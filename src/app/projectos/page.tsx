import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getContent } from "@/lib/content";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Pic, Title } from "@/components/bits";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projectos — Ramos & Cunha" };

export default async function Projectos() {
  const [c, projects] = await Promise.all([
    getContent(),
    db.project.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="sec paper page-top">
        <div className="wrap">
          <p className="eyebrow">{c.projects_eyebrow}</p>
          <Title as="h1" main={c.projects_title} accent={c.projects_title_accent} />
          <div className="proj-all">
            {projects.map((p) => (
              <figure key={p.id} className="proj">
                <Pic src={p.image} alt={p.title} />
                <figcaption>
                  {p.category && <small className="label">{p.category}</small>}
                  <h3>{p.title}</h3>
                  {(p.location || p.year) && <p className="meta">{[p.location, p.year].filter(Boolean).join(", ")}</p>}
                </figcaption>
              </figure>
            ))}
            {projects.length === 0 && <p className="empty">Ainda não há projectos publicados.</p>}
          </div>
        </div>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
