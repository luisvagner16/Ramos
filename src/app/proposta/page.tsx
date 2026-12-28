import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/lib/db";
import { getContent, listFrom } from "@/lib/content";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import InquiryForm from "@/components/InquiryForm";
import { ContactLinks } from "@/components/bits";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Pedir proposta",
  description: "Descreva o seu espaço e receba uma proposta de paisagismo, jardinagem ou manutenção da Ramos & Cunha.",
  alternates: { canonical: "/proposta" },
};

export default async function Proposta({ searchParams }: { searchParams: { enviado?: string; servico?: string | string[] } }) {
  const [c, services] = await Promise.all([
    getContent(),
    db.service.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: { title: true } }),
  ]);
  const titles = services.map((s) => s.title);
  const steps = listFrom(c, "step");
  const wanted = String(searchParams.servico ?? "");

  return (
    <>
      <SiteHeader c={c} />
      <main id="conteudo" className="sec page-top">
        <div className="wrap contact-grid">
          <div>
            <h1 className="h1">Fale-nos do seu espaço.</h1>
            <p className="lead">Diga-nos onde fica, que tamanho tem e o que pretende. Se preferir, contacte-nos directamente.</p>
            <address className="contact-info">
              <ContactLinks c={c} />
            </address>
            {steps.length > 0 && (
              <section className="next">
                <h2>O que acontece a seguir</h2>
                <ol>
                  {steps.map((s) => (
                    <li key={s.title}>
                      <strong>{s.title}</strong>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          {searchParams.enviado ? (
            <div className="panel" role="status">
              <h2 className="h2">Pedido recebido.</h2>
              <p>Obrigado. A nossa equipa vai analisar o pedido e responder para o contacto que indicou.</p>
              <Link href="/projectos" className="btn outline">
                Ver projectos
              </Link>
            </div>
          ) : (
            <InquiryForm services={titles} selected={titles.includes(wanted) ? wanted : ""} />
          )}
        </div>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
