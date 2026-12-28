import { NextResponse } from "next/server";
import { getApiAdmin } from "@/lib/auth";
import { getDbPool } from "@/lib/db";

export async function GET() {
  if (!await getApiAdmin()) return NextResponse.json({ error: "Authentification requise." }, { status: 401 });

  try {
    const result = await getDbPool().query(
      `SELECT o.id, o.numero, o.email_client, o.statut, o.total_ttc, o.devise,
              o.adresse_livraison, o.created_at,
              COUNT(l.id)::INT AS nombre_articles,
              COALESCE(
                JSON_AGG(JSON_BUILD_OBJECT(
                  'reference', l.reference,
                  'designation', l.designation,
                  'quantite', l.quantite,
                  'total_ligne_ttc', l.total_ligne_ttc
                )) FILTER (WHERE l.id IS NOT NULL),
                '[]'::JSON
              ) AS lignes
       FROM commandes o
       LEFT JOIN lignes_commande l ON l.commande_id = o.id
       GROUP BY o.id
       ORDER BY o.created_at DESC
       LIMIT 100`,
    );
    return NextResponse.json({ commandes: result.rows });
  } catch (error) {
    console.error("Impossible de charger les commandes du back-office.", error);
    return NextResponse.json({ error: "Les commandes sont indisponibles." }, { status: 503 });
  }
}
