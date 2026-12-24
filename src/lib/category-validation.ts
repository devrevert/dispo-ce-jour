import type { NextRequest } from "next/server";

export interface CategoryInput {
  nom: string;
  slug: string;
  univers: "commun" | "pro" | "particulier";
  parentId: number | null;
  ordre: number;
  actif: boolean;
}

function slugify(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr-FR")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function parseCategory(value: unknown): CategoryInput | null {
  if (!value || typeof value !== "object") return null;
  const data = value as Record<string, unknown>;
  const nom = typeof data.nom === "string" ? data.nom.trim() : "";
  const rawSlug = typeof data.slug === "string" ? data.slug.trim() : "";
  const univers = data.univers;
  const rawParentId = data.parentId;
  const parentId = rawParentId === "" || rawParentId === null || rawParentId === undefined
    ? null
    : typeof rawParentId === "number" || (typeof rawParentId === "string" && rawParentId.trim() !== "")
      ? Number(rawParentId)
      : Number.NaN;
  const rawOrder = data.ordre === undefined || data.ordre === "" ? 0 : data.ordre;
  const ordre = typeof rawOrder === "number" || typeof rawOrder === "string" ? Number(rawOrder) : Number.NaN;
  const actif = data.actif === undefined ? true : data.actif;
  const slug = slugify(rawSlug || nom);

  if (
    !nom || nom.length > 120 ||
    !slug || slug.length > 120 ||
    (univers !== "commun" && univers !== "pro" && univers !== "particulier") ||
    (parentId !== null && (!Number.isInteger(parentId) || parentId < 1)) ||
    !Number.isInteger(ordre) ||
    typeof actif !== "boolean"
  ) {
    return null;
  }

  return { nom, slug, univers, parentId, ordre, actif };
}

export async function parseCategoryBody(request: NextRequest): Promise<CategoryInput | null> {
  try {
    return parseCategory(await request.json());
  } catch {
    return null;
  }
}
