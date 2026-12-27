import Link from "next/link";

const links = [
  { href: "/#essencia", label: "Sobre nós" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/projectos", label: "Projectos" },
  { href: "/proposta", label: "Contacto" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="Ramos & Cunha — início">
          <span className="mono">R/C</span>
          <span className="brand-txt">
            <strong>
              RAMOS <em>&amp;</em> CUNHA
            </strong>
            <small>Paisagismo · Angola</small>
          </span>
        </Link>

        <nav className="nav" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <Link className="cta-link" href="/proposta">
          Pedir proposta <span aria-hidden>↗</span>
        </Link>

        <details className="menu-m">
          <summary>Menu</summary>
          <div>
            {links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <Link href="/proposta">Pedir proposta</Link>
          </div>
        </details>
      </div>
    </header>
  );
}
