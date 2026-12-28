import "server-only";
import { getDbPool } from "@/lib/db";
import { type EditableSitePageSlug, type PublishedSitePage, type SitePageContent } from "@/lib/site-content-contract";

export { isEditableSitePageSlug } from "@/lib/site-content-contract";

export function parseSitePageContent(value: unknown): SitePageContent | null {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  const body = value as Record<string, unknown>;
  const notice = body.notice === null || body.notice === ""
    ? null
    : typeof body.notice === "string" && body.notice.trim().length <= 1000
      ? body.notice.trim()
      : undefined;
  if (
    notice === undefined ||
    !Array.isArray(body.paragraphs) ||
    body.paragraphs.length > 20 ||
    (body.paragraphs.length === 0 && !notice)
  ) return null;

  const paragraphs: string[] = [];
  let totalLength = 0;
  for (const value of body.paragraphs) {
    if (typeof value !== "string" || value.trim().length === 0 || value.trim().length > 5000 || value.includes("\u0000")) {
      return null;
    }
    const paragraph = value.trim();
    totalLength += paragraph.length;
    if (totalLength > 20000) return null;
    paragraphs.push(paragraph);
  }

  return { notice, paragraphs };
}

export async function getPublishedSitePage(slug: EditableSitePageSlug): Promise<PublishedSitePage | null> {
  const result = await getDbPool().query<{
    slug: EditableSitePageSlug;
    titre: string;
    contenu: unknown;
  }>(
    "SELECT slug, titre, contenu FROM pages_site WHERE slug = $1 AND publie = TRUE",
    [slug],
  );
  const row = result.rows[0];
  if (!row) return null;
  const contenu = parseSitePageContent(row.contenu);
  return contenu ? { slug: row.slug, titre: row.titre, contenu } : null;
}
