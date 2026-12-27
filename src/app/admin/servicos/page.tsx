import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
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
        <summary className="btn dark">Novo serviço</summary>
        <form action={saveService} className="item">
          <label>Título<input name="title" required /></label>
          <label>Descrição<textarea name="description" rows={3} /></label>
          <div className="two">
            <label>Ordem<input name="sortOrder" type="number" defaultValue={services.length + 1} /></label>
            <label className="check"><input name="published" type="checkbox" defaultChecked /> Publicado</label>
          </div>
          <button className="btn dark" type="submit">Criar serviço</button>
        </form>
      </details>

      {services.map((s) => (
        <form key={s.id} action={saveService} className="item">
          <input type="hidden" name="id" value={s.id} />
          <label>Título<input name="title" defaultValue={s.title} required /></label>
          <label>Descrição<textarea name="description" rows={3} defaultValue={s.description} /></label>
          <div className="two">
            <label>Ordem<input name="sortOrder" type="number" defaultValue={s.sortOrder} /></label>
            <label className="check"><input name="published" type="checkbox" defaultChecked={s.published} /> Publicado</label>
          </div>
          <div className="row">
            <button className="btn dark sm" type="submit">Guardar</button>
            <button className="btn danger sm" type="submit" formAction={deleteService} formNoValidate>Apagar</button>
          </div>
        </form>
      ))}
      {services.length === 0 && <p className="muted">Ainda não há serviços.</p>}
    </>
  );
}
