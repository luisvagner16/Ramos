import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { logout } from "./auth-actions";


export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Administração — Ramos & Cunha", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) return <div className="adm adm-bare">{children}</div>;

  const novos = await db.inquiry.count({ where: { status: "NOVO" } });

  return (
    <div className="adm">
      <aside className="adm-side">
        <div className="adm-brand">
          <span className="mono">R/C</span>
          <span>Administração</span>
        </div>
        <nav>
          <Link href="/admin">Painel</Link>
          <Link href="/admin/conteudo">Conteúdo do site</Link>
          <Link href="/admin/servicos">Serviços</Link>
          <Link href="/admin/projectos">Projectos</Link>
          <Link href="/admin/pedidos">
            Pedidos {novos > 0 && <b className="badge">{novos}</b>}
          </Link>
          <Link href="/admin/utilizadores">Utilizadores</Link>
        </nav>
        <div className="adm-foot">
          <a href="/" target="_blank" rel="noopener noreferrer">
            Ver o site ↗
          </a>
          <small>{session.email}</small>
          <form action={logout}>
            <button className="btn ghost sm" type="submit">
              Terminar sessão
            </button>
          </form>
        </div>
      </aside>
      <main className="adm-main">{children}</main>
    </div>
  );
}
