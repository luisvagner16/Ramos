import Link from "next/link";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getContent } from "@/lib/content";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Botanical, Pic, Title } from "@/components/bits";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return { title: c.seo_title, description: c.seo_description };
}

export default async function Home() {
  const [c, services, projects] = await Promise.all([
    getContent(),
    db.service.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] }),
    db.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
      take: 3,
    }),
  ]);

  const expParagraphs = c.exp_text.split(/\n+/).filter(Boolean);
  const stats = [1, 2, 3]
    .map((n) => ({ value: c[`stat${n}_value`], label: c[`stat${n}_label`] }))
    .filter((s) => s.value || s.label);

  return (
    <>
      <SiteHeader />
      <main>
        {/* Destaque */}
        <section className="hero">
          <Pic src={c.hero_image} alt="" className="hero-bg" eager />
          <div className="hero-shade" />
          <div className="wrap hero-in">
            <p className="eyebrow light">{c.hero_eyebrow}</p>
            <h1 className="display hero-title">
              {c.hero_title} <em>{c.hero_title_accent}</em>
            </h1>
            <p className="hero-sub">{c.hero_subtitle}</p>
            <a href="#essencia" className="btn cream">
              {c.hero_cta} <span aria-hidden>↓</span>
            </a>
          </div>
          <div className="hero-seal" aria-hidden>
            <span>{c.hero_since_label}</span>
            <strong>{c.hero_since}</strong>
            <i />
            <span>{c.hero_place}</span>
          </div>
        </section>

        {/* 01 · Essência */}
        <section id="essencia" className="sec paper">
          <div className="wrap">
            <div className="sec-label">
              <span className="num">01</span>
              <span className="label">{c.about_label}</span>
            </div>
            <div className="about-grid">
              <p className="tagline">{c.about_tagline}</p>
              <Title main={c.about_title} accent={c.about_title_accent} className="about-title" />
              <div className="about-copy">
                <p>{c.about_p1}</p>
                <p>{c.about_p2}</p>
                <a href="#experiencia" className="ulink label">
                  {c.about_link} <span aria-hidden>→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 02 · Serviços */}
        <section id="servicos" className="sec sand">
          <div className="wrap">
            <div className="sec-label">
              <span className="num">02</span>
              <span className="label">{c.services_label}</span>
            </div>
            <p className="eyebrow">{c.services_eyebrow}</p>
            <div className="services-head">
              <Title main={c.services_title} accent={c.services_title_accent} />
              <p className="services-intro">{c.services_intro}</p>
            </div>

            <div className="cards">
              {services.map((s, i) => (
                <article key={s.id} className="card">
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <div className="card-ico">
                    <Botanical i={i} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <Link href={`/proposta?servico=${encodeURIComponent(s.title)}`} className="label more">
                    Saiba mais <span aria-hidden>↗</span>
                  </Link>
                </article>
              ))}
              {services.length === 0 && <p className="empty">Ainda não há serviços publicados.</p>}
            </div>
          </div>
        </section>

        {/* Experiência */}
        <section id="experiencia" className="exp">
          <div className="exp-img">
            <Pic src={c.exp_image} alt="" />
            <span className="exp-block" aria-hidden />
          </div>
          <div className="exp-panel">
            <p className="eyebrow gold">{c.exp_eyebrow}</p>
            <Title main={c.exp_title} accent={c.exp_title_accent} className="exp-title" />
            <div className="exp-text">
              {expParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <dl className="stats">
              {stats.map((s, i) => (
                <div key={i}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 03 · Projectos */}
        <section id="projectos" className="sec paper">
          <div className="wrap">
            <div className="sec-label">
              <span className="num">03</span>
              <span className="label">{c.projects_label}</span>
            </div>
            <p className="eyebrow">{c.projects_eyebrow}</p>
            <div className="projects-head">
              <Title main={c.projects_title} accent={c.projects_title_accent} />
              <Link href="/projectos" className="ulink label">
                {c.projects_link} <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="proj-grid">
              {projects.map((p) => (
                <figure key={p.id} className="proj">
                  <Pic src={p.image} alt={p.title} />
                  <figcaption>
                    {p.category && <small className="label">{p.category}</small>}
                    <h3>{p.title}</h3>
                  </figcaption>
                </figure>
              ))}
              {projects.length === 0 && <p className="empty">Ainda não há projectos publicados.</p>}
            </div>
          </div>
        </section>

        {/* Chamada final */}
        <section className="cta">
          <Pic src={c.cta_image} alt="" className="cta-bg" />
          <div className="cta-shade" />
          <div className="wrap cta-in">
            <p className="eyebrow light center">{c.cta_eyebrow}</p>
            <Title main={c.cta_title} accent={c.cta_title_accent} className="cta-title" />
            <p className="cta-text">{c.cta_text}</p>
            <Link href="/proposta" className="btn cream">
              {c.cta_button} <span aria-hidden>↗</span>
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
