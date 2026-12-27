import Link from "next/link";
import type { Content } from "@/lib/content";

export default function SiteFooter({ c }: { c: Content }) {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <span className="mono">R/C</span>
          <span className="brand-txt">
            <strong>
              RAMOS <em>&amp;</em> CUNHA
            </strong>
            <small>Paisagismo · Angola</small>
          </span>
        </div>

        <div>
          <h3 className="label">Navegação</h3>
          <Link href="/#essencia">Sobre nós</Link>
          <Link href="/#servicos">Serviços</Link>
          <Link href="/projectos">Projectos</Link>
        </div>

        <div>
          <h3 className="label">Contactos</h3>
          {c.contact_email && <a href={`mailto:${c.contact_email}`}>{c.contact_email}</a>}
          {c.contact_phone && <a href={`tel:${c.contact_phone.replace(/\s+/g, "")}`}>{c.contact_phone}</a>}
          {c.contact_address && <span>{c.contact_address}</span>}
        </div>

        <div>
          <h3 className="label">Redes</h3>
          {c.instagram_url && (
            <a href={c.instagram_url} target="_blank" rel="noopener noreferrer">
              Instagram ↗
            </a>
          )}
          {c.linkedin_url && (
            <a href={c.linkedin_url} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          )}
        </div>
      </div>
      <div className="wrap foot-base">
        <span>
          © {new Date().getFullYear()} {c.footer_copy}
        </span>
      </div>
    </footer>
  );
}
