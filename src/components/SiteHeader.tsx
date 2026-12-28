"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "./bits";

const links = [
  { href: "/#essencia", label: "Sobre nós" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/projectos", label: "Projectos" },
  { href: "/#contacto", label: "Contacto" },
];

type Contacts = { contact_phone?: string; contact_email?: string; contact_address?: string };

export default function SiteHeader({ c }: { c: Contacts }) {
  const tel = c.contact_phone?.replace(/\s+/g, "");
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <a href="#conteudo" className="skip">
        Saltar para o conteúdo
      </a>
      <div className="topbar">
        <div className="wrap">
          {c.contact_address && <span>{c.contact_address}</span>}
          {c.contact_email && <a href={`mailto:${c.contact_email}`}>{c.contact_email}</a>}
          {tel && <a href={`tel:${tel}`}>{c.contact_phone}</a>}
        </div>
      </div>
      <div className="wrap bar">
        <Brand />
        <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Fechar" : "Menu"}
        </button>
        <nav id="menu" className={open ? "nav open" : "nav"} aria-label="Principal" onClick={() => setOpen(false)}>
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
          <Link href="/proposta" className="btn primary" aria-current={path === "/proposta" ? "page" : undefined}>
            Pedir proposta
          </Link>
          {tel && (
            <a href={`tel:${tel}`} className="btn outline only-mobile">
              Ligar {c.contact_phone}
            </a>
          )}
        </nav>
      </div>
    </header>
  );
}
