"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Painel" },
  { href: "/admin/conteudo", label: "Conteúdo do site" },
  { href: "/admin/servicos", label: "Serviços" },
  { href: "/admin/projectos", label: "Projectos" },
  { href: "/admin/pedidos", label: "Pedidos" },
  { href: "/admin/utilizadores", label: "Utilizadores" },
];

export default function AdminNav({ novos }: { novos: number }) {
  const path = usePathname();
  return (
    <nav aria-label="Administração">
      {links.map((l) => (
        <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
          {l.label}
          {l.href === "/admin/pedidos" && novos > 0 && (
            <span className="badge" aria-label={`${novos} por tratar`}>
              {novos}
            </span>
          )}
        </Link>
      ))}
    </nav>
  );
}
