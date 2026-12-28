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

export default function SiteHeader() {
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
        </nav>
      </div>
    </header>
  );
}
