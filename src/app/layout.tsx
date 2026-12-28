import type { Metadata, Viewport } from "next";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "./globals.css";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: "Ramos & Cunha | Paisagismo em Angola", template: "%s | Ramos & Cunha" },
  description: "Projectos de paisagismo, jardinagem profissional e manutenção de espaços verdes em Angola.",
  openGraph: { type: "website", locale: "pt_AO", siteName: "Ramos & Cunha" },
};

export const viewport: Viewport = { themeColor: "#15301f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-AO">
      <body>{children}</body>
    </html>
  );
}
