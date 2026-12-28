import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import pg from "pg";

const { Pool } = pg;
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const defaultSource = path.join(projectRoot, "data", "imports", "revert", "catalogue.csv");

export function parseCsv(source) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  let closedQuote = false;

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (quoted) {
      if (character === '"' && source[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
        closedQuote = true;
      } else {
        cell += character;
      }
      continue;
    }

    if (character === '"' && cell.length === 0 && !closedQuote) {
      quoted = true;
    } else if (character === ";") {
      row.push(cell);
      cell = "";
      closedQuote = false;
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && source[index + 1] === "\n") index += 1;
      row.push(cell);
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
      cell = "";
      closedQuote = false;
    } else if (closedQuote && !/\s/.test(character)) {
      throw new Error(`CSV invalide : caractère inattendu après un guillemet à la position ${index + 1}.`);
    } else if (!closedQuote) {
      cell += character;
    }
  }

  if (quoted) throw new Error("CSV invalide : un champ entre guillemets n’est pas fermé.");
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    if (row.some((value) => value.length > 0)) rows.push(row);
  }
  return rows;
}

function parseDecimal(value, label, rowNumber) {
  const normalized = value.trim().replace(/[\s\u00a0\u202f€]/g, "").replace(",", ".");
  const number = Number(normalized);
  if (!normalized || !Number.isFinite(number)) {
    throw new Error(`Ligne ${rowNumber} : valeur numérique invalide pour « ${label} ».`);
  }
  return number;
}

function parseImageUrl(value, rowNumber) {
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/images/") && !trimmed.includes("..")) return trimmed;
  try {
    const imageUrl = new URL(trimmed);
    if (imageUrl.protocol === "https:") return imageUrl.toString();
  } catch {
    // The validation error below reports the source line.
  }
  throw new Error(`Ligne ${rowNumber} : l’image doit utiliser HTTPS ou un chemin /images/ local.`);
}

export function parseCatalogCsv(source) {
  const rows = parseCsv(source);
  if (rows.length < 2) throw new Error("Le CSV doit contenir un en-tête et au moins un produit.");

  const headers = rows[0].map((header, index) =>
    (index === 0 ? header.replace(/^\uFEFF/, "") : header).trim().toLocaleLowerCase("fr-FR"),
  );
  const requiredHeaders = ["reference", "designation", "categorie_slug", "prix_ttc", "taux_tva", "stock"];
  const positions = new Map(headers.map((header, index) => [header, index]));
  const missing = requiredHeaders.filter((header) => !positions.has(header));
  if (missing.length) throw new Error(`Colonnes obligatoires manquantes : ${missing.join(", ")}.`);
  if (positions.size !== headers.length) throw new Error("Le CSV contient des noms de colonnes en double.");

  const read = (cells, name) => cells[positions.get(name)]?.trim() ?? "";
  const references = new Set();
  return rows.slice(1).map((cells, index) => {
    const rowNumber = index + 2;
    if (cells.length !== headers.length) {
      throw new Error(`Ligne ${rowNumber} : ${cells.length} colonnes au lieu de ${headers.length}.`);
    }
    const reference = read(cells, "reference");
    const designation = read(cells, "designation");
    const categorieSlug = read(cells, "categorie_slug");
    const prixTtc = parseDecimal(read(cells, "prix_ttc"), "prix_ttc", rowNumber);
    const tauxTva = parseDecimal(read(cells, "taux_tva"), "taux_tva", rowNumber);
    const stock = parseDecimal(read(cells, "stock"), "stock", rowNumber);
    if (!reference || reference.length > 80 || !designation || designation.length > 255 || !categorieSlug) {
      throw new Error(`Ligne ${rowNumber} : référence, désignation ou catégorie invalide.`);
    }
    if (references.has(reference)) throw new Error(`Ligne ${rowNumber} : référence dupliquée « ${reference} ».`);
    references.add(reference);
    if (prixTtc < 0 || tauxTva < 0 || tauxTva > 100 || !Number.isInteger(stock) || stock < 0) {
      throw new Error(`Ligne ${rowNumber} : prix, TVA ou stock hors limites.`);
    }
    const prixHt = Math.round((prixTtc / (1 + tauxTva / 100) + Number.EPSILON) * 100) / 100;
    return {
      reference,
      designation,
      categorieSlug,
      description: read(cells, "description"),
      prixTtc,
      prixHt,
      tauxTva,
      stock,
      imageUrl: positions.has("image_url") ? parseImageUrl(read(cells, "image_url"), rowNumber) : null,
      imageAlt: positions.has("image_alt") ? read(cells, "image_alt") : "",
    };
  });
}

function loadLocalEnvironment() {
  const localEnvPath = path.join(projectRoot, ".env.local");
  if (process.env.DATABASE_URL || !existsSync(localEnvPath)) return;
  for (const line of readFileSync(localEnvPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || match[1] in process.env) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

export async function importCatalog(pool, products) {
  const categoryResult = await pool.query("SELECT id, slug FROM categories WHERE actif = TRUE");
  const categories = new Map(categoryResult.rows.map((category) => [category.slug, category.id]));
  if (categories.has("consommables")) categories.set("consommable", categories.get("consommables"));
  const missingSlugs = [...new Set(products.map((product) => product.categorieSlug).filter((slug) => !categories.has(slug)))];
  if (missingSlugs.length) throw new Error(`Catégories inconnues ou inactives : ${missingSlugs.join(", ")}.`);

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    for (const product of products) {
      await client.query(
        `INSERT INTO produits
          (reference, designation, categorie_id, description, prix_ht, prix_ttc, taux_tva,
           stock_dispo, image_url, image_alt, actif)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, TRUE)
         ON CONFLICT (reference) DO UPDATE SET
           designation = EXCLUDED.designation,
           categorie_id = EXCLUDED.categorie_id,
           description = EXCLUDED.description,
           prix_ht = EXCLUDED.prix_ht,
           prix_ttc = EXCLUDED.prix_ttc,
           taux_tva = EXCLUDED.taux_tva,
           stock_dispo = EXCLUDED.stock_dispo,
           image_url = EXCLUDED.image_url,
           image_alt = EXCLUDED.image_alt,
           updated_at = NOW()`,
        [
          product.reference,
          product.designation,
          categories.get(product.categorieSlug),
          product.description || null,
          product.prixHt,
          product.prixTtc,
          product.tauxTva,
          product.stock,
          product.imageUrl,
          product.imageAlt || null,
        ],
      );
    }
    await client.query("COMMIT");
    return products.length;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

async function main() {
  loadLocalEnvironment();
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL est absent. Configurez-le dans .env.local avant l’import.");
  }
  const sourcePath = process.argv[2] ? path.resolve(projectRoot, process.argv[2]) : defaultSource;
  const csv = readFileSync(sourcePath, "utf8");
  const products = parseCatalogCsv(csv);
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  try {
    const count = await importCatalog(pool, products);
    console.log(`${count} produit(s) importé(s) depuis ${path.relative(projectRoot, sourcePath)}.`);
  } finally {
    await pool.end();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : "Échec de l’import du catalogue.");
    process.exitCode = 1;
  });
}
