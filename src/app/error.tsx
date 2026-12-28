"use client";

import { Brand } from "@/components/bits";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="wrap message-page">
      <Brand />
      <h1 className="h1">Não foi possível abrir a página.</h1>
      <p>O problema é do nosso lado. Tente novamente dentro de instantes.</p>
      <div className="actions">
        <button type="button" className="btn primary" onClick={reset}>
          Tentar novamente
        </button>
      </div>
    </main>
  );
}
