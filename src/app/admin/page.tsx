import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export default async function Painel() {
  const me = await requireAdmin();
  const [novos, servicos, projectos, recentes] = await Promise.all([
    db.inquiry.count({ where: { status: "NOVO" } }),
    db.service.count(),
    db.project.count(),
    db.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return (
    <>
      <h1>Olá, {me.name}</h1>
      <div className="tiles">
        <Link href="/admin/pedidos" className="tile">
          <strong>{novos}</strong>
          <span>pedidos novos</span>
        </Link>
        <Link href="/admin/servicos" className="tile">
          <strong>{servicos}</strong>
          <span>serviços</span>
        </Link>
        <Link href="/admin/projectos" className="tile">
          <strong>{projectos}</strong>
          <span>projectos</span>
        </Link>
      </div>

      <h2>Últimos pedidos</h2>
      {recentes.length === 0 ? (
        <p className="muted">Ainda não chegaram pedidos pelo formulário do site.</p>
      ) : (
        <table className="tbl">
          <tbody>
            {recentes.map((q) => (
              <tr key={q.id}>
                <td>{q.name}</td>
                <td>{q.service ?? "—"}</td>
                <td>{q.createdAt.toLocaleDateString("pt-PT")}</td>
                <td>
                  <span className={`pill ${q.status.toLowerCase()}`}>{q.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
