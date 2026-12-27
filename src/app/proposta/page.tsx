import type { Metadata } from "next";
import { db } from "@/lib/db";
import { getContent } from "@/lib/content";
import { submitInquiry } from "@/app/actions";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Title } from "@/components/bits";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Pedir proposta — Ramos & Cunha" };

export default async function Proposta({ searchParams }: { searchParams: { enviado?: string; erro?: string; servico?: string } }) {
  const [c, services] = await Promise.all([
    getContent(),
    db.service.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }], select: { title: true } }),
  ]);
  const selected = searchParams.servico ?? "";

  return (
    <>
      <SiteHeader />
      <main className="sec paper page-top">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Contacto</p>
            <Title as="h1" main="Vamos falar sobre o seu" accent="espaço." />
            <div className="contact-info">
              {c.contact_email && <a href={`mailto:${c.contact_email}`}>{c.contact_email}</a>}
              {c.contact_phone && <a href={`tel:${c.contact_phone.replace(/\s+/g, "")}`}>{c.contact_phone}</a>}
              {c.contact_address && <span>{c.contact_address}</span>}
            </div>
          </div>

          {searchParams.enviado ? (
            <div className="notice ok" role="status">
              <h2 className="display">Pedido recebido.</h2>
              <p>Obrigado. A nossa equipa responde-lhe em breve.</p>
            </div>
          ) : (
            <form action={submitInquiry} className="form">
              {searchParams.erro && (
                <p className="err" role="alert">
                  Verifique o nome, o email e a mensagem (mínimo 10 caracteres).
                </p>
              )}
              <label>
                Nome
                <input name="name" required minLength={2} autoComplete="name" />
              </label>
              <div className="two">
                <label>
                  Email
                  <input name="email" type="email" required autoComplete="email" />
                </label>
                <label>
                  Telefone
                  <input name="phone" type="tel" autoComplete="tel" />
                </label>
              </div>
              <label>
                Serviço
                <select name="service" defaultValue={selected}>
                  <option value="">Ainda não sei</option>
                  {services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Mensagem
                <textarea name="message" rows={5} required minLength={10} />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
              <button className="btn dark" type="submit">
                Enviar pedido <span aria-hidden>↗</span>
              </button>
            </form>
          )}
        </div>
      </main>
      <SiteFooter c={c} />
    </>
  );
}
