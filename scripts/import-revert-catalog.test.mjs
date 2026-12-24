import assert from "node:assert/strict";
import test from "node:test";
import { parseCatalogCsv, parseCsv } from "./import-revert-catalog.mjs";

test("CSV parser handles quoted semicolons, escaped quotes and CRLF", () => {
  assert.deepEqual(
    parseCsv('reference;designation\r\nA-1;"Serrure; ""renforcée"""\r\n'),
    [["reference", "designation"], ["A-1", 'Serrure; "renforcée"']],
  );
});

test("catalog parser accepts French decimal values and derives HT from TTC", () => {
  const products = parseCatalogCsv(
    "reference;designation;categorie_slug;prix_ttc;taux_tva;stock;image_url\n" +
      'R-1;"Ampoule E27";eclairage;"120,00";20;3;/images/categories/electricite/famille/eclairage/eclairage.webp\n',
  );
  assert.equal(products[0].prixHt, 100);
  assert.equal(products[0].prixTtc, 120);
  assert.equal(products[0].stock, 3);
});

test("catalog parser rejects duplicate references and invalid image protocols", () => {
  const header = "reference;designation;categorie_slug;prix_ttc;taux_tva;stock;image_url\n";
  const product = "R-1;Produit;eclairage;10;20;1;https://images.example.invalid/product.webp\n";
  assert.throws(() => parseCatalogCsv(header + product + product), /référence dupliquée/);
  assert.throws(() => parseCatalogCsv(header + "R-2;Produit;eclairage;10;20;1;http://images.invalid/product.webp\n"), /HTTPS/);
});
