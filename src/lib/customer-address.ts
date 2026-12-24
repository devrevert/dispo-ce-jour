export interface CustomerAddressInput {
  nom: string;
  adresse1: string;
  adresse2: string | null;
  codePostal: string;
  ville: string;
  pays: string;
  telephone: string | null;
  estFacturation: boolean;
  estLivraison: boolean;
}

function readText(value: unknown, maxLength: number, required: boolean): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (required && !text) return null;
  if (text.length > maxLength) return null;
  return text || null;
}

export function parseCustomerAddress(value: unknown): CustomerAddressInput | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  const nom = readText(body.nom, 180, true);
  const adresse1 = readText(body.adresse1, 255, true);
  const adresse2 = readText(body.adresse2 ?? "", 255, false);
  const codePostal = readText(body.codePostal, 20, true);
  const ville = readText(body.ville, 120, true);
  const pays = readText(body.pays, 2, true)?.toUpperCase() ?? null;
  const telephone = readText(body.telephone ?? "", 40, false);

  if (
    !nom || !adresse1 || !codePostal || !ville ||
    !pays || !/^[A-Z]{2}$/.test(pays) ||
    typeof body.estFacturation !== "boolean" ||
    typeof body.estLivraison !== "boolean" ||
    (!body.estFacturation && !body.estLivraison)
  ) {
    return null;
  }

  return {
    nom,
    adresse1,
    adresse2,
    codePostal,
    ville,
    pays,
    telephone,
    estFacturation: body.estFacturation,
    estLivraison: body.estLivraison,
  };
}
