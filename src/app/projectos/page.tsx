import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { getContent } from "@/lib/content";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { ProjectCard, Title } from "@/components/bits";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Projectos",
  description: "Projectos de paisagismo e manutenção de jardins realizados pela Ramos & Cunha em Angola.",
  alternates: { canonical: "/projectos" },
};

export default async function Projectos({ searchParams }: { searchParams: { categoria?: string | string[] } }) {
  const [c, projects] = await Promise.all([
    getContent(),
    db.project.findMany({ where: { published: true }, orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }] }),
  ]);
  const categories = [...new Set(projects.map((p) => p.category).filter(Boolean))];
  const wanted = String(searchParams.categoria ?? "");
  const current = categories.includes(wanted) ? wanted : "";
  const shown = current ? projects.filter((p) => p.category === current) : projects;

  return (
    <>
      <SiteHeader c={c} />
      <main id="conteudo" className="sec page-top">
        <div className="wrap">
          <Title as="h1" main={c.projects_title} accent={c.projects_title_accent} />
          {c.projects_intro && <p className="lead page-lead">{c.projects_intro}</p>}
          {categories.length > 1 && (
            <nav className="filters" aria-label="Filtrar por categoria">
              <Link href="/projectos" scroll={false} aria-current={current ? undefined : "true"}>
                Todos
              </Link>
              {categories.map((cat) => (
                <Link key={cat} href={`/projectos?categoria=${encodeURIComponent(cat)}`} scroll={false} aria-current={current === cat ? "true" : undefined}>
                  {cat}
                </Link>
              ))}
            </nav>
          )}
          {shown.length === 0 ? (
            <p className="empty">Ainda não há projectos publicados.</p>
          ) : (
            <div className={current ? "proj-all" : "proj-all lead-first"}>
              {shown.map((p) => (
                <ProjectCard key={p.id} p={p} as="h2" />
              ))}
            </div>
          )}
          <div className="page-end">
            <p>Tem um espaço em mente?</p>
            <Link href="/proposta" className="btn primary">
              Pedir proposta
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
