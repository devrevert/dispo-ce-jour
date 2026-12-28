import type { NextRequest } from "next/server";

export interface ProductInput {
  reference: string;
  designation: string;
  categorieId: number | null;
  description: string;
  prixHt: number;
  prixTtc: number;
  tauxTva: number;
  stock: number;
  actif: boolean;
  imageUrl: string | null;
  imageAlt: string;
  autoriserReapprovisionnement: boolean;
  maxReapprovisionnement: number | null;
  estPopulaire: boolean;
  estNouveaute: boolean;
  estDestockage: boolean;
  estBonPlan: boolean;
  prixBarreTtc: number | null;
}

export function parseProduct(value: unknown): ProductInput | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const reference = typeof data.reference === "string" ? data.reference.trim() : "";
  const designation = typeof data.designation === "string" ? data.designation.trim() : "";
  const description = typeof data.description === "string" ? data.description.trim() : "";
  const imageUrlValue = typeof data.imageUrl === "string" ? data.imageUrl.trim() : "";
  const imageAlt = typeof data.imageAlt === "string" ? data.imageAlt.trim() : "";

  const numberFrom = (input: unknown): number => {
    if (typeof input === "number") return input;
    if (typeof input === "string" && input.trim() !== "") return Number(input);
    return Number.NaN;
  };
  const optionalNumberFrom = (input: unknown): number | null => {
    if (input === "" || input === null || input === undefined) return null;
    return numberFrom(input);
  };
  const prixTtc = numberFrom(data.prixTtc);
  const tauxTva = numberFrom(data.tauxTva);
  const prixHt = Math.round((prixTtc / (1 + tauxTva / 100) + Number.EPSILON) * 100) / 100;
  const prixBarreTtc = optionalNumberFrom(data.prixBarreTtc);
  const stock = numberFrom(data.stock);
  const categorieId = optionalNumberFrom(data.categorieId);
  const actif = data.actif === undefined ? true : data.actif;
  const autoriserReapprovisionnement = data.autoriserReapprovisionnement === undefined
    ? false
    : data.autoriserReapprovisionnement;
  const estPopulaire = data.estPopulaire === undefined ? false : data.estPopulaire;
  const estNouveaute = data.estNouveaute === undefined ? false : data.estNouveaute;
  const estDestockage = data.estDestockage === undefined ? false : data.estDestockage;
  const estBonPlan = data.estBonPlan === undefined ? false : data.estBonPlan;
  const maxReapprovisionnement = optionalNumberFrom(data.maxReapprovisionnement);
  const imageUrl = imageUrlValue
    ? imageUrlValue.startsWith("/images/") && !imageUrlValue.includes("..")
      ? imageUrlValue
      : (() => {
          try {
            const parsed = new URL(imageUrlValue);
            return parsed.protocol === "https:" ? parsed.toString() : null;
          } catch {
            return null;
          }
        })()
    : null;

  if (
    !reference || reference.length > 80 ||
    !designation || designation.length > 255 ||
    description.length > 10000 ||
    !Number.isFinite(prixTtc) || prixTtc < 0 ||
    !Number.isFinite(tauxTva) || tauxTva < 0 || tauxTva > 100 ||
    (prixBarreTtc !== null && (!Number.isFinite(prixBarreTtc) || prixBarreTtc <= prixTtc)) ||
    !Number.isInteger(stock) || stock < 0 ||
    (categorieId !== null && (!Number.isInteger(categorieId) || categorieId < 1)) ||
    typeof actif !== "boolean" ||
    typeof autoriserReapprovisionnement !== "boolean" ||
    typeof estPopulaire !== "boolean" ||
    typeof estNouveaute !== "boolean" ||
    typeof estDestockage !== "boolean" ||
    typeof estBonPlan !== "boolean" ||
    (maxReapprovisionnement !== null && (!Number.isInteger(maxReapprovisionnement) || maxReapprovisionnement < 1)) ||
    imageAlt.length > 255 ||
    imageUrlValue.length > 2048 ||
    (imageUrlValue.length > 0 && imageUrl === null)
  ) {
    return null;
  }

  return {
    reference,
    designation,
    categorieId,
    description,
    prixHt,
    prixTtc,
    tauxTva,
    stock,
    actif,
    imageUrl,
    imageAlt,
    autoriserReapprovisionnement,
    maxReapprovisionnement,
    estPopulaire,
    estNouveaute,
    estDestockage,
    estBonPlan,
    prixBarreTtc,
  };
}

export async function parseProductBody(request: NextRequest): Promise<ProductInput | null> {
  try {
    return parseProduct(await request.json());
  } catch {
    return null;
  }
}
