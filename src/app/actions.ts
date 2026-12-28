"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export type InquiryState = { errors: Record<string, string>; values: Record<string, string> };

const LIMITS = { name: 120, email: 160, phone: 40, service: 120, message: 4000 };
const MAX_PER_HOUR = 5;

export async function submitInquiry(_prev: InquiryState, f: FormData): Promise<InquiryState> {
  // campo-armadilha para robôs: pessoas não o veem nem o preenchem
  if (String(f.get("website") ?? "").trim() !== "") redirect("/proposta?enviado=1");

  const values = Object.fromEntries(
    Object.entries(LIMITS).map(([k, max]) => [k, String(f.get(k) ?? "").trim().slice(0, max)]),
  ) as Record<keyof typeof LIMITS, string>;

  const errors: Record<string, string> = {};
  if (values.name.length < 2) errors.name = "Indique o seu nome.";
  if (!/^\S+@\S+\.\S+$/.test(values.email)) errors.email = "Indique um email válido, por exemplo nome@empresa.ao.";
  if (values.message.length < 10) errors.message = "Descreva o que pretende em pelo menos 10 caracteres.";
  if (Object.keys(errors).length > 0) return { errors, values };

  try {
    const recent = await db.inquiry.count({
      where: { email: values.email, createdAt: { gt: new Date(Date.now() - 60 * 60 * 1000) } },
    });
    if (recent >= MAX_PER_HOUR) {
      return { errors: { form: "Já recebemos vários pedidos deste email. Contacte-nos por telefone se for urgente." }, values };
    }
    await db.inquiry.create({ data: { ...values, phone: values.phone || null, service: values.service || null } });
  } catch (e) {
    console.error("Falha ao gravar o pedido", e);
    return { errors: { form: "Não foi possível enviar o pedido. Tente novamente ou contacte-nos por telefone." }, values };
  }

  redirect("/proposta?enviado=1");
}
