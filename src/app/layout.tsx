   import type { Metadata } from "next";
   import "@fontsource/poppins/300.css";
   import "@fontsource/poppins/300-italic.css";
   import "@fontsource/poppins/400.css";
   import "@fontsource/poppins/400-italic.css";
   import "@fontsource/poppins/500.css";
   import "./globals.css";

   export const metadata: Metadata = {
     title: "Ramos & Cunha — Paisagismo em Angola",
     description: "Projectos de paisagismo, jardinagem profissional e manutenção de espaços verdes em Angola.",
   };

   export default function RootLayout({ children }: { children: React.ReactNode }) {
     return (
       <html lang="pt-AO">
         <body>{children}</body>
       </html>
     );
   }