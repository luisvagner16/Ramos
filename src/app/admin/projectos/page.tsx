import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import ImageField from "@/components/ImageField";
import SubmitButton from "@/components/SubmitButton";
import { Pic } from "@/components/bits";
import { saveProject, deleteProject } from "../actions";

type P = { id?: string; title?: string; category?: string; location?: string; year?: string; image?: string; sortOrder?: number; featured?: boolean; published?: boolean };

function ProjectForm({ p, isNew }: { p: P; isNew?: boolean }) {
  return (
    <form action={saveProject} className={isNew ? "item" : undefined}>
      {p.id && <input type="hidden" name="id" value={p.id} />}
      <label>Título<input name="title" defaultValue={p.title} required /></label>
      <div className="two">
        <label>Categoria<input name="category" defaultValue={p.category} placeholder="Residencial" /></label>
        <label>Local<input name="location" defaultValue={p.location} placeholder="Talatona, Luanda" /></label>
      </div>
      <div className="two">
        <label>Ano<input name="year" defaultValue={p.year} /></label>
        <label>Ordem<input name="sortOrder" type="number" defaultValue={p.sortOrder ?? 0} /></label>
      </div>
      <div className="field">
        <span className="lbl">Fotografia</span>
        <ImageField name="image" defaultValue={p.image ?? ""} />
      </div>
      <div className="row">
        <label className="check"><input name="featured" type="checkbox" defaultChecked={p.featured} /> Destacar na página inicial</label>
        <label className="check"><input name="published" type="checkbox" defaultChecked={p.published ?? true} /> Publicado</label>
      </div>
      <div className="row">
        <SubmitButton>{isNew ? "Criar projecto" : "Guardar"}</SubmitButton>
        {!isNew && <SubmitButton className="btn danger" formAction={deleteProject} formNoValidate confirm={`Apagar o projecto "${p.title}"? Esta acção não pode ser desfeita.`}>Apagar</SubmitButton>}
      </div>
    </form>
  );
}

export default async function Projectos({ searchParams }: { searchParams: { ok?: string; erro?: string } }) {
  await requireAdmin();
  const projects = await db.project.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });

  return (
    <>
      <h1>Projectos</h1>
      <p className="muted">Na página inicial aparecem até 3 projectos: os destacados primeiro, depois por ordem.</p>
      {searchParams.ok && <p className="ok" role="status">Alterações guardadas.</p>}
      {searchParams.erro && <p className="err" role="alert">O projecto precisa de um título.</p>}

      <details className="newbox">
        <summary className="btn primary">Novo projecto</summary>
        <ProjectForm p={{ sortOrder: projects.length + 1, featured: false }} isNew />
      </details>

      {projects.map((p) => (
        <details key={p.id} className="entry">
          <summary>
            <span className="entry-thumb"><Pic src={p.image} seed={p.title} /></span>
            <span className="entry-txt">
              {p.title}
              <small className="muted">{[p.category, p.location, p.year].filter(Boolean).join(" · ")}</small>
            </span>
            {p.featured && <span className="pill">Destaque</span>}
            {!p.published && <span className="pill oculto">Oculto</span>}
          </summary>
          <ProjectForm p={p} />
        </details>
      ))}
      {projects.length === 0 && <p className="muted">Ainda não há projectos.</p>}
    </>
  );
}
