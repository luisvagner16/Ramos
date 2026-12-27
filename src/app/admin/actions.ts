"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { GROUPS } from "@/lib/content";

const str = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
const num = (f: FormData, k: string) => {
  const v = parseInt(str(f, k), 10);
  return Number.isFinite(v) ? v : 0;
};
const bool = (f: FormData, k: string) => f.get(k) === "on";

function refreshSite() {
  revalidatePath("/");
  revalidatePath("/projectos");
  revalidatePath("/proposta");
}

/* ---------- Conteúdo do site ---------- */
export async function saveContent(f: FormData) {
  await requireAdmin();
  const fields = GROUPS.flatMap((g) => g.fields).filter((x) => f.has(x.key));
  await db.$transaction(
    fields.map((x) => {
      const value = String(f.get(x.key) ?? "");
      return db.setting.upsert({ where: { key: x.key }, update: { value }, create: { key: x.key, value } });
    }),
  );
  refreshSite();
  redirect("/admin/conteudo?ok=1");
}

/* ---------- Serviços ---------- */
export async function saveService(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  const data = {
    title: str(f, "title"),
    description: str(f, "description"),
    sortOrder: num(f, "sortOrder"),
    published: bool(f, "published"),
  };
  if (!data.title) redirect("/admin/servicos?erro=1");
  if (id) await db.service.update({ where: { id }, data });
  else await db.service.create({ data });
  refreshSite();
  redirect("/admin/servicos?ok=1");
}

export async function deleteService(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  if (id) await db.service.deleteMany({ where: { id } });
  refreshSite();
  redirect("/admin/servicos?ok=1");
}

/* ---------- Projectos ---------- */
export async function saveProject(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  const data = {
    title: str(f, "title"),
    category: str(f, "category"),
    location: str(f, "location"),
    year: str(f, "year"),
    image: str(f, "image"),
    sortOrder: num(f, "sortOrder"),
    featured: bool(f, "featured"),
    published: bool(f, "published"),
  };
  if (!data.title) redirect("/admin/projectos?erro=1");
  if (id) await db.project.update({ where: { id }, data });
  else await db.project.create({ data });
  refreshSite();
  redirect("/admin/projectos?ok=1");
}

export async function deleteProject(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  if (id) await db.project.deleteMany({ where: { id } });
  refreshSite();
  redirect("/admin/projectos?ok=1");
}

/* ---------- Pedidos de proposta ---------- */
export async function setInquiryStatus(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  const status = str(f, "status");
  if (id && ["NOVO", "CONTACTADO", "FECHADO"].includes(status)) {
    await db.inquiry.update({ where: { id }, data: { status } });
  }
  redirect("/admin/pedidos");
}

export async function deleteInquiry(f: FormData) {
  await requireAdmin();
  const id = str(f, "id");
  if (id) await db.inquiry.deleteMany({ where: { id } });
  redirect("/admin/pedidos");
}

/* ---------- Administradores ---------- */
export async function saveAdmin(f: FormData) {
  await requireAdmin();
  const email = str(f, "email").toLowerCase();
  const name = str(f, "name") || "Administrador";
  const password = String(f.get("password") ?? "");

  if (!/^\S+@\S+\.\S+$/.test(email)) redirect("/admin/utilizadores?erro=email");

  const existing = await db.adminUser.findUnique({ where: { email } });
  if ((!existing || password) && password.length < 10) redirect("/admin/utilizadores?erro=senha");

  const passwordHash = password ? await bcrypt.hash(password, 12) : null;
  if (existing) {
    await db.adminUser.update({ where: { email }, data: { name, ...(passwordHash ? { passwordHash } : {}) } });
  } else {
    await db.adminUser.create({ data: { email, name, passwordHash: passwordHash as string } });
  }
  redirect("/admin/utilizadores?ok=1");
}

export async function deleteAdmin(f: FormData) {
  const me = await requireAdmin();
  const id = str(f, "id");
  if (id === me.id) redirect("/admin/utilizadores?erro=eu");
  if ((await db.adminUser.count()) <= 1) redirect("/admin/utilizadores?erro=ultimo");
  await db.adminUser.deleteMany({ where: { id } });
  redirect("/admin/utilizadores?ok=1");
}
