import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const localEnvPath = path.join(projectRoot, ".env.local");

if (!process.env.DATABASE_URL && existsSync(localEnvPath)) {
  for (const line of readFileSync(localEnvPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || match[1] in process.env) continue;
    process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL est absent. Configurez .env.local avant de créer le compte.");
}

function derivePassword(password, salt) {
  return new Promise((resolve, reject) => {
    scryptCallback(password, salt, 64, { N: 16384, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (error, key) => {
      if (error) reject(error);
      else resolve(key);
    });
  });
}

async function readHidden(prompt) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== "function") {
    throw new Error("Lancez cette commande depuis un terminal interactif pour saisir le mot de passe sans l’afficher.");
  }
  stdout.write(prompt);
  stdin.setRawMode(true);
  stdin.resume();
  return new Promise((resolve, reject) => {
    let value = "";
    const onData = (chunk) => {
      const character = chunk.toString();
      if (character === "\u0003") {
        cleanup();
        reject(new Error("Création annulée."));
      } else if (character === "\r" || character === "\n") {
        cleanup();
        resolve(value);
      } else if (character === "\u007f" || character === "\b") {
        value = value.slice(0, -1);
      } else if (character >= " ") {
        value += character;
      }
    };
    const cleanup = () => {
      stdin.removeListener("data", onData);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write("\n");
    };
    stdin.on("data", onData);
  });
}

const prompt = createInterface({ input: stdin, output: stdout });
const email = (await prompt.question("Adresse e-mail du premier administrateur : ")).trim().toLowerCase();
const name = (await prompt.question("Nom affiché : ")).trim();
prompt.close();

if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !name || name.length > 180) {
  throw new Error("Adresse e-mail ou nom invalide.");
}

const password = await readHidden("Mot de passe (14 caractères minimum) : ");
const confirmation = await readHidden("Confirmer le mot de passe : ");
if (password.length < 14 || password !== confirmation) {
  throw new Error("Le mot de passe doit contenir au moins 14 caractères et les deux saisies doivent correspondre.");
}

const salt = randomBytes(16);
const passwordHash = [
  "scrypt",
  16384,
  8,
  1,
  salt.toString("base64url"),
  (await derivePassword(password, salt)).toString("base64url"),
].join("$");

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
try {
  const existing = await pool.query("SELECT 1 FROM utilisateurs WHERE LOWER(email) = $1", [email]);
  if (existing.rowCount) {
    throw new Error("Un compte utilise déjà cette adresse e-mail.");
  }
  await pool.query(
    `INSERT INTO utilisateurs (email, nom, mot_de_passe_hash, role, email_verifie_le)
     VALUES ($1, $2, $3, 'admin', NOW())`,
    [email, name, passwordHash],
  );
  console.log(`Compte administrateur créé pour ${email}.`);
} finally {
  await pool.end();
}
