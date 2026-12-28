import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import SubmitButton from "@/components/SubmitButton";
import { saveService, deleteService } from "../actions";

export default async function Servicos({ searchParams }: { searchParams: { ok?: string; erro?: string } }) {
  await requireAdmin();
  const services = await db.service.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <>
      <h1>Serviços</h1>
      {searchParams.ok && <p className="ok" role="status">Alterações guardadas.</p>}
      {searchParams.erro && <p className="err" role="alert">O serviço precisa de um título.</p>}

      <details className="newbox">
        <summary className="btn primary">Novo serviço</summary>
        <form action={saveService} className="item">
          <label>Título<input name="title" required /></label>
          <label>Descrição<textarea name="description" rows={3} /></label>
          <div className="two">
            <label>Ordem<input name="sortOrder" type="number" defaultValue={services.length + 1} /></label>
            <label className="check"><input name="published" type="checkbox" defaultChecked /> Publicado</label>
          </div>
          <SubmitButton>Criar serviço</SubmitButton>
        </form>
      </details>

      {services.map((s) => (
        <details key={s.id} className="entry">
          <summary>
            <span className="entry-txt">{s.title}</span>
            {!s.published && <span className="pill oculto">Oculto</span>}
          </summary>
          <form action={saveService}>
            <input type="hidden" name="id" value={s.id} />
            <label>Título<input name="title" defaultValue={s.title} required /></label>
            <label>Descrição<textarea name="description" rows={3} defaultValue={s.description} /></label>
            <div className="two">
              <label>Ordem<input name="sortOrder" type="number" defaultValue={s.sortOrder} /></label>
              <label className="check"><input name="published" type="checkbox" defaultChecked={s.published} /> Publicado</label>
            </div>
            <div className="row">
              <SubmitButton>Guardar</SubmitButton>
              <SubmitButton className="btn danger" formAction={deleteService} formNoValidate confirm={`Apagar o serviço "${s.title}"? Esta acção não pode ser desfeita.`}>Apagar</SubmitButton>
            </div>
          </form>
        </details>
      ))}
      {services.length === 0 && <p className="muted">Ainda não há serviços.</p>}
    </>
  );
}
