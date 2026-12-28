import type { Metadata, Viewport } from "next";
import { Source_Sans_3 } from "next/font/google";
import "@/styles/tokens.css";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DispoceJour.fr — Fournitures techniques",
  description: "Fournitures techniques : électricité, serrurerie, visserie et consommables.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={sourceSans.className}>{children}</body>
    </html>
  );
}
