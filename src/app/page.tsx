import { HomePageClient } from "@/components/pages/HomePageClient";
import { getPublicProducts } from "@/lib/store-catalog";
import type { StoreProduct } from "@/lib/catalog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let products: StoreProduct[] = [];
  let catalogUnavailable = false;

  try {
    products = await getPublicProducts();
  } catch {
    catalogUnavailable = true;
  }

  return <HomePageClient initialProducts={products} catalogUnavailable={catalogUnavailable} />;
}
