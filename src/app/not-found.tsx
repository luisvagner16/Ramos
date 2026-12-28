import Link from "next/link";
import { Brand } from "@/components/bits";

export default function NotFound() {
  return (
    <main className="wrap message-page">
      <Brand />
      <h1 className="h1">Esta página não existe.</h1>
      <p>O endereço pode ter mudado ou conter um erro.</p>
      <div className="actions">
        <Link href="/" className="btn primary">
          Ir para o início
        </Link>
        <Link href="/projectos" className="btn outline">
          Ver projectos
        </Link>
      </div>
    </main>
  );
}
