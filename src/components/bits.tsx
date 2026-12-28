import Link from "next/link";
import Elevation from "./Elevation";
import Plan from "./Plan";

type PicProps = { src?: string; alt?: string; seed?: string; type?: string; className?: string; eager?: boolean };

/** Fotografia do conteúdo. Sem fotografia, desenha a planta do projecto (`seed`) ou, sem `seed`, um alçado. */
export function Pic({ src, alt = "", seed, type, className = "", eager = false }: PicProps) {
  return (
    <div className={`pic ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
      ) : seed ? (
        <Plan seed={seed} type={type} />
      ) : (
        <Elevation />
      )}
    </div>
  );
}

/** Junta as duas partes do título guardadas no admin. */
export function Title({ main, accent, as: Tag = "h2" }: { main: string; accent: string; as?: "h1" | "h2" }) {
  return <Tag className={Tag}>{[main, accent].filter(Boolean).join(" ")}</Tag>;
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Ramos & Cunha, página inicial">
      <span className="mono" aria-hidden>
        R/C
      </span>
      <span className="brand-txt">
        <strong>
          Ramos <em>&amp;</em> Cunha
        </strong>
        <small>Paisagismo e jardinagem</small>
      </span>
    </Link>
  );
}

type ProjectInfo = { title: string; category: string; location: string; year: string; image: string };

export function ProjectCard({ p, as: Heading = "h3" }: { p: ProjectInfo; as?: "h2" | "h3" }) {
  const meta = [p.category, p.location, p.year].filter(Boolean).join(" · ");
  return (
    <article className="proj">
      <Pic src={p.image} alt={p.title} seed={p.title} type={p.category} />
      <Heading>{p.title}</Heading>
      {meta && <p>{meta}</p>}
    </article>
  );
}

/** Contactos directos; só mostra os que estiverem preenchidos no admin. */
export function ContactLinks({ c }: { c: Record<string, string> }) {
  const wa = c.contact_whatsapp.replace(/\D/g, "");
  return (
    <>
      {c.contact_phone && <a href={`tel:${c.contact_phone.replace(/\s+/g, "")}`}>{c.contact_phone}</a>}
      {wa && (
        <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      )}
      {c.contact_email && <a href={`mailto:${c.contact_email}`}>{c.contact_email}</a>}
      {c.contact_address && <span>{c.contact_address}</span>}
    </>
  );
}
