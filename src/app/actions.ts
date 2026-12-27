"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";

const clean = (f: FormData, k: string) => String(f.get(k) ?? "").trim();

export async function submitInquiry(f: FormData) {
  // campo-armadilha para robôs: pessoas não o veem nem o preenchem
  if (clean(f, "website") !== "") redirect("/proposta?enviado=1");

  const name = clean(f, "name");
  const email = clean(f, "email");
  const phone = clean(f, "phone");
  const service = clean(f, "service");
  const message = clean(f, "message");

  if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
    redirect("/proposta?erro=1");
  }

  await db.inquiry.create({
    data: {
      name: name.slice(0, 120),
      email: email.slice(0, 160),
      phone: phone.slice(0, 40) || null,
      service: service.slice(0, 120) || null,
      message: message.slice(0, 4000),
    },
  });

  redirect("/proposta?enviado=1");
}
