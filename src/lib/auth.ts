import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export const COOKIE = "rc_session";

export type Session = { id: string; email: string; name: string };

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s || s.length < 16) throw new Error("AUTH_SECRET em falta ou demasiado curto (mín. 16 caracteres).");
  return new TextEncoder().encode(s);
}

export async function createSession(user: Session) {
  const token = await new SignJWT({ email: user.email, name: user.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());

  cookies().set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function getSession(): Promise<Session | null> {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { id: String(payload.sub), email: String(payload.email), name: String(payload.name ?? "") };
  } catch {
    return null;
  }
}

/** Usar no início de cada página/acção do admin. Confirma também que o utilizador ainda existe. */
export async function requireAdmin(): Promise<Session> {
  const s = await getSession();
  if (!s) redirect("/admin/login");
  const exists = await db.adminUser.findUnique({ where: { id: s.id }, select: { id: true } });
  if (!exists) redirect("/admin/login");
  return s;
}

export function destroySession() {
  cookies().delete(COOKIE);
}
