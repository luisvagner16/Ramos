import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

// SVG fica de fora: pode conter scripts
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX = 4 * 1024 * 1024; // limite de corpo das funções da Vercel é ~4,5 MB

export async function POST(req: Request) {
  if (!(await getSession())) return NextResponse.json({ error: "Não autorizado." }, { status: 401 });

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "Envio de imagens não configurado (BLOB_READ_WRITE_TOKEN). Cole o URL da imagem." },
      { status: 400 },
    );
  }

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Ficheiro em falta." }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "Só são aceites imagens JPG, PNG, WebP ou AVIF." }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "Imagem acima de 4 MB. Comprima-a primeiro." }, { status: 400 });

  const safe = file.name.toLowerCase().replace(/[^a-z0-9.]+/g, "-");
  const blob = await put(`ramos-cunha/${Date.now()}-${safe}`, file, { access: "public" });
  return NextResponse.json({ url: blob.url });
}
