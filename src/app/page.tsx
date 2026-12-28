import Link from "next/link";
import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getContent, listFrom } from "@/lib/content";
import { siteUrl } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Elevation from "@/components/Elevation";
import { ContactLinks, Pic, ProjectCard, Title } from "@/components/bits";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const c = await getContent();
  return {
    title: { absolute: c.seo_title },
    description: c.seo_description,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "pt_AO",
      siteName: "Ramos & Cunha",
      title: c.seo_title,
      description: c.seo_description,
      url: "/",
      images: c.hero_image ? [c.hero_image] : undefined,
    },
  };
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
  const stats = [1, 2, 3].map((n) => ({ value: c[`stat${n}_value`], label: c[`stat${n}_label`] })).filter((s) => s.value);
  const steps = listFrom(c, "step");
  const sectors = listFrom(c, "sector");

  const business = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Ramos & Cunha",
    description: c.seo_description,
    url: siteUrl(),
    telephone: c.contact_phone || undefined,
    email: c.contact_email || undefined,
    address: c.contact_address || undefined,
    foundingDate: c.hero_since || undefined,
    areaServed: "Angola",
    sameAs: [c.instagram_url, c.facebook_url, c.linkedin_url].filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
      <SiteHeader c={c} />
      <main id="conteudo">
        <section className="hero">
          <Pic src={c.hero_image} eager />
          <div className="wrap">
            <div className="hero-copy">
              <Title as="h1" main={c.hero_title} accent={c.hero_title_accent} />
              <p className="lead">{c.hero_subtitle}</p>
              <div className="actions">
                <Link href="/proposta" className="btn light">
                  Pedir proposta
                </Link>
                {c.hero_cta && (
                  <a href="#projectos" className="btn outline-light">
                    {c.hero_cta}
                  </a>
                )}
              </div>
              <p className="hero-facts">
                {c.hero_since && (
                  <span>
                    {c.hero_since_label} {c.hero_since}
                  </span>
                )}
                {c.hero_place && <span>{c.hero_place}</span>}
              </p>
            </div>
          </div>
        </section>

        {stats.length > 0 && (
          <section className="facts" aria-label="A empresa em números">
            <dl className="wrap stats">
              {stats.map((s, i) => (
                <div key={i}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section id="essencia" className="sec">
          <div className="wrap about">
            <Title main={c.about_title} accent={c.about_title_accent} />
            <div className="about-txt">
              {c.about_tagline && <p className="opening">{c.about_tagline}</p>}
              <div className="copy">
                <p>{c.about_p1}</p>
                <p>{c.about_p2}</p>
                {c.about_link && (
                  <a href="#experiencia" className="link">
                    {c.about_link}
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="sec mist">
          <div className="wrap split aside">
            <div className="aside-head">
              <Title main={c.services_title} accent={c.services_title_accent} />
              <p className="copy">{c.services_intro}</p>
            </div>
            {services.length === 0 ? (
              <p className="empty">Ainda não há serviços publicados.</p>
            ) : (
              <ul className="services">
                {services.map((s) => (
                  <li key={s.id}>
                    <h3>{s.title}</h3>
                    <p>{s.description}</p>
                    <Link href={`/proposta?servico=${encodeURIComponent(s.title)}`} className="link" aria-label={`Pedir proposta: ${s.title}`}>
                      Pedir proposta
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="projectos" className="sec">
          <div className="wrap">
            <div className="sec-head between">
              <Title main={c.projects_title} accent={c.projects_title_accent} />
              <Link href="/projectos" className="link">
                {c.projects_link}
              </Link>
            </div>
            {projects.length === 0 ? (
              <p className="empty">Ainda não há projectos publicados.</p>
            ) : (
              <div className="proj-feature" data-count={projects.length}>
                {projects.map((p) => (
                  <ProjectCard key={p.id} p={p} />
                ))}
              </div>
            )}
          </div>
        </section>

        {sectors.length > 0 && (
          <section id="clientes" className="sectors">
            <div className="sectors-copy">
              <h2 className="h2">{c.sectors_title}</h2>
              <ul>
                {sectors.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Pic src={c.sectors_image} seed="alameda" type="condomínio" />
          </section>
        )}

        <section id="experiencia" className="sec">
          <div className="wrap exp">
            <Pic src={c.exp_image} seed="ramos-cunha" />
            <div>
              <Title main={c.exp_title} accent={c.exp_title_accent} />
              <div className="copy">
                {expParagraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {steps.length > 0 && (
          <section id="metodo" className="sec mist">
            <div className="wrap">
              <h2 className="h2 sec-head">{c.process_title}</h2>
              <ol className="steps">
                {steps.map((s, i) => (
                  <li key={i}>
                    <span className="step-n" aria-hidden>
                      {i + 1}
                    </span>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section id="contacto" className="cta">
          <div className="wrap split">
            <div>
              <Title main={c.cta_title} accent={c.cta_title_accent} />
              <p className="lead">{c.cta_text}</p>
              <Link href="/proposta" className="btn light">
                {c.cta_button}
              </Link>
            </div>
            <address className="cta-contacts">
              <ContactLinks c={c} />
            </address>
          </div>
          <div className="skyline">
            <Elevation dark />
          </div>
        </section>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
