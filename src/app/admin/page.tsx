import Link from "next/link";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { DEFAULTS, getContent } from "@/lib/content";
import { STATUS } from "@/lib/status";

export default async function Painel() {
  const me = await requireAdmin();
  const [c, novos, servicos, projectos, semFoto, recentes] = await Promise.all([
    getContent(),
    db.inquiry.count({ where: { status: "NOVO" } }),
    db.service.count(),
    db.project.count(),
    db.project.count({ where: { published: true, image: "" } }),
    db.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  // o que ainda está com valores de exemplo ou em falta no site público
  const porCompletar = [
    c.contact_phone === DEFAULTS.contact_phone && { href: "/admin/conteudo", text: "Indicar o telefone verdadeiro" },
    !c.hero_image && { href: "/admin/conteudo", text: "Adicionar a fotografia principal da página inicial" },
    !c.exp_image && { href: "/admin/conteudo", text: "Adicionar a fotografia da secção Experiência" },
    semFoto > 0 && { href: "/admin/projectos", text: `Adicionar fotografias aos projectos publicados (${semFoto} sem imagem)` },
  ].filter((t): t is { href: string; text: string } => Boolean(t));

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

      {porCompletar.length > 0 && (
        <section className="todo">
          <h2>Por completar no site</h2>
          <ul>
            {porCompletar.map((t) => (
              <li key={t.text}>
                <Link href={t.href}>{t.text}</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2>Últimos pedidos</h2>
      {recentes.length === 0 ? (
        <p className="muted">Ainda não chegaram pedidos pelo formulário do site.</p>
      ) : (
        <div className="tbl-box">
        <table className="tbl">
          <thead>
            <tr>
              <th>Nome</th>
              <th>Serviço</th>
              <th>Data</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {recentes.map((q) => (
              <tr key={q.id}>
                <td>{q.name}</td>
                <td>{q.service ?? "—"}</td>
                <td>{q.createdAt.toLocaleDateString("pt-PT")}</td>
                <td>
                  <span className={`pill ${q.status.toLowerCase()}`}>{STATUS[q.status] ?? q.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}
    </>
  );
}
