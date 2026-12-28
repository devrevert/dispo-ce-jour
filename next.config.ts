import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  devIndicators: {
    buildActivity: false,
    appIsrStatus: false,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    const targets: Record<string, string> = {
      "/catalogue/consommable": "/catalogue/visserie-consommables/consommables",
      "/catalogue/electricite/consommable": "/catalogue/visserie-consommables/consommables",
      "/electricite/consommable": "/catalogue/visserie-consommables/consommables",
      "/electricite/consommable/adhesifs-et-isolants": "/catalogue/visserie-consommables/adhesifs-isolants",
      "/electricite/consommable/piles-et-batteries": "/catalogue/visserie-consommables/piles-batteries",
      "/electricite/consommable/protection-et-epi": "/catalogue/visserie-consommables/protection-epi",
      "/electricite/consommable/raccordement": "/catalogue/visserie-consommables/raccordement",
      "/electricite/consommable/rubans-et-attaches": "/catalogue/visserie-consommables/rubans-attaches",
      "/electricite/consommable/visserie-et-petites-fixations": "/catalogue/visserie-consommables/visserie-fixations",
      "/catalogue/consommable/adhesifs-et-isolants": "/catalogue/visserie-consommables/adhesifs-isolants",
      "/catalogue/consommable/piles-et-batteries": "/catalogue/visserie-consommables/piles-batteries",
      "/catalogue/consommable/protection-et-epi": "/catalogue/visserie-consommables/protection-epi",
      "/catalogue/consommable/raccordement": "/catalogue/visserie-consommables/raccordement",
      "/catalogue/consommable/rubans-et-attaches": "/catalogue/visserie-consommables/rubans-attaches",
      "/catalogue/consommable/visserie-et-petites-fixations": "/catalogue/visserie-consommables/visserie-fixations",
    };
    return Object.entries(targets).map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301 as const,
    }));
  },
};

export default nextConfig;
