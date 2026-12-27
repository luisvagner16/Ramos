"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { createSession, destroySession } from "@/lib/auth";

export async function login(f: FormData) {
  const email = String(f.get("email") ?? "").trim().toLowerCase();
  const password = String(f.get("password") ?? "");

  const user = email ? await db.adminUser.findUnique({ where: { email } }) : null;
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !ok) redirect("/admin/login?erro=1");

  await createSession({ id: user.id, email: user.email, name: user.name });
  redirect("/admin");
}

export async function logout() {
  destroySession();
  redirect("/admin/login");
}
