import { NextResponse } from "next/server";
import { getPublicProducts } from "@/lib/store-catalog";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json({ produits: await getPublicProducts() }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      console.error("Impossible de charger le catalogue public.", error);
    }
    return NextResponse.json({ error: "Le catalogue est indisponible." }, { status: 503 });
  }
}
