import Link from "next/link";
import type { Content } from "@/lib/content";
import { Brand, ContactLinks } from "./bits";

export default function SiteFooter({ c }: { c: Content }) {
  const social = [
    { label: "Instagram", url: c.instagram_url },
    { label: "Facebook", url: c.facebook_url },
    { label: "LinkedIn", url: c.linkedin_url },
  ].filter((s) => s.url);

  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <Brand />
        <nav aria-label="Rodapé">
          <h2>Empresa</h2>
          <Link href="/#essencia">Sobre nós</Link>
          <Link href="/#servicos">Serviços</Link>
          <Link href="/projectos">Projectos</Link>
          <Link href="/proposta">Pedir proposta</Link>
        </nav>
        <div>
          <h2>Contactos</h2>
          <ContactLinks c={c} />
        </div>
        {social.length > 0 && (
          <div>
            <h2>Redes sociais</h2>
            {social.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        )}
      </div>
      <p className="wrap foot-base">
        © {new Date().getFullYear()} {c.footer_copy}
      </p>
    </footer>
  );
}
