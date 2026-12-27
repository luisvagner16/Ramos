export function Botanical({ i }: { i: number }) {
  const common = { viewBox: "0 0 160 160", fill: "none", stroke: "currentColor", strokeWidth: 1.2, "aria-hidden": true } as const;
  const n = i % 3;
  if (n === 0)
    return (
      <svg {...common}>
        <path d="M80 18c-14 22-14 52 0 76 14-24 14-54 0-76Z" />
        <path d="M72 100c-22-6-44-30-50-52 24 4 46 26 50 52Z" />
        <path d="M88 100c22-6 44-30 50-52-24 4-46 26-50 52Z" />
      </svg>
    );
  if (n === 1)
    return (
      <svg {...common}>
        <path d="M74 26c22-6 40 4 40 4s-8 32-34 44c-20-4-26-28-6-48Z" />
        <path d="M24 82c18-10 38 2 44 20-8 20-30 26-42 10-6-8-4-20-2-30Z" />
        <path d="M92 84c22-2 34 0 38 6-2 26-10 46-24 50-14-8-18-34-14-56Z" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="88" cy="40" r="30" />
      <circle cx="48" cy="86" r="30" />
      <circle cx="108" cy="100" r="30" />
    </svg>
  );
}

function Leaf() {
  return (
    <svg viewBox="0 0 160 160" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden width="72" height="72">
      <path d="M80 18c-14 22-14 52 0 76 14-24 14-54 0-76Z" />
      <path d="M72 100c-22-6-44-30-50-52 24 4 46 26 50 52Z" />
      <path d="M88 100c22-6 44-30 50-52-24 4-46 26-50 52Z" />
    </svg>
  );
}

/** Imagem do conteúdo; se ainda não houver foto, mostra um bloco verde com folhas. */
export function Pic({ src, alt = "", className = "", eager = false }: { src?: string; alt?: string; className?: string; eager?: boolean }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} />;
  }
  return (
    <div className={`pic-empty ${className}`} role="img" aria-label={alt || "Imagem por adicionar"}>
      <Leaf />
    </div>
  );
}

/** Título com a parte final em itálico, como no design. */
export function Title({ main, accent, as: Tag = "h2", className = "" }: { main: string; accent: string; as?: "h1" | "h2"; className?: string }) {
  return (
    <Tag className={`display ${className}`}>
      {main} <em>{accent}</em>
    </Tag>
  );
}
