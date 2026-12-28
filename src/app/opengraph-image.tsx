import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Ramos & Cunha, paisagismo e jardinagem em Angola";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem mostrada quando o site é partilhado no WhatsApp e nas redes sociais. */
export default async function Image() {
  const font = await readFile(join(process.cwd(), "node_modules/@fontsource/poppins/files/poppins-latin-500-normal.woff"));
  const hill = { position: "absolute" as const, borderRadius: "50%" };
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px 90px", background: "#15301f", color: "#fff", fontFamily: "Poppins", position: "relative" }}>
        <div style={{ ...hill, left: -160, bottom: -520, width: 1000, height: 680, background: "#1e432c" }} />
        <div style={{ ...hill, right: -220, bottom: -560, width: 1100, height: 760, background: "#2c6b40" }} />
        <div style={{ display: "flex", fontSize: 104, letterSpacing: -3 }}>
          Ramos<span style={{ color: "#e0926f", margin: "0 24px" }}>&</span>Cunha
        </div>
        <div style={{ display: "flex", marginTop: 12, fontSize: 40, color: "#b9d3ae" }}>Paisagismo e jardinagem em Angola</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Poppins", data: font, weight: 500 }] },
  );
}
