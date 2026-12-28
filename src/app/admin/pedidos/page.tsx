import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { STATUS } from "@/lib/status";
import SubmitButton from "@/components/SubmitButton";
import { setInquiryStatus, deleteInquiry } from "../actions";

export default async function Pedidos() {
  await requireAdmin();
  const items = await db.inquiry.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <h1>Pedidos de proposta</h1>
      {items.length === 0 && <p className="muted">Ainda não chegaram pedidos pelo formulário do site.</p>}

      {items.map((q) => (
        <article key={q.id} className="item inq">
          <header>
            <div>
              <strong>{q.name}</strong>
              <small className="muted">
                {q.createdAt.toLocaleString("pt-PT", { dateStyle: "medium", timeStyle: "short" })}
                {q.service ? ` · ${q.service}` : ""}
              </small>
            </div>
            <span className={`pill ${q.status.toLowerCase()}`}>{STATUS[q.status] ?? q.status}</span>
          </header>
          <p className="inq-msg">{q.message}</p>
          <p className="inq-contact">
            <a href={`mailto:${q.email}`}>{q.email}</a>
            {q.phone && <a href={`tel:${q.phone.replace(/\s+/g, "")}`}>{q.phone}</a>}
          </p>
          <div className="row">
            <form action={setInquiryStatus} className="row">
              <input type="hidden" name="id" value={q.id} />
              <select name="status" defaultValue={q.status} aria-label="Estado">
                <option value="NOVO">Novo</option>
                <option value="CONTACTADO">Contactado</option>
                <option value="FECHADO">Fechado</option>
              </select>
              <SubmitButton className="btn outline sm">Guardar estado</SubmitButton>
            </form>
            <form action={deleteInquiry}>
              <input type="hidden" name="id" value={q.id} />
              <SubmitButton className="btn danger sm" confirm={`Apagar o pedido de ${q.name}? Esta acção não pode ser desfeita.`}>Apagar</SubmitButton>
            </form>
          </div>
        </article>
      ))}
    </>
  );
}
