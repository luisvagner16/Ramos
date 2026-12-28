import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import AdminNav from "@/components/AdminNav";
import { logout } from "./auth-actions";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Administração", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) return <div className="adm adm-bare">{children}</div>;

  const novos = await db.inquiry.count({ where: { status: "NOVO" } });

  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-brand">
          <span className="mono" aria-hidden>R/C</span>
          <span>Administração</span>
        </div>
        <AdminNav novos={novos} />
        <div className="adm-foot">
          <a href="/" target="_blank" rel="noopener noreferrer">
            Ver o site
          </a>
          <small>{session.email}</small>
          <form action={logout}>
            <button className="btn outline-light sm" type="submit">
              Terminar sessão
            </button>
          </form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
