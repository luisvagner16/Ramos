import { requireAdmin } from "@/lib/auth";
import { GROUPS, getContent } from "@/lib/content";
import ImageField from "@/components/ImageField";
import { saveContent } from "../actions";

export default async function Conteudo({ searchParams }: { searchParams: { ok?: string } }) {
  await requireAdmin();
  const c = await getContent();

  return (
    <form action={saveContent}>
      <div className="bar-top">
        <h1>Conteúdo do site</h1>
        <button className="btn dark" type="submit">
          Guardar alterações
        </button>
      </div>
      {searchParams.ok && (
        <p className="ok" role="status">
          Alterações guardadas. O site já está actualizado.
        </p>
      )}

      {GROUPS.map((g) => (
        <fieldset key={g.id} className="group">
          <legend>{g.title}</legend>
          {g.fields.map((f) => (
            <div key={f.key} className="field">
              <label htmlFor={f.key}>{f.label}</label>
              {f.type === "textarea" ? (
                <textarea id={f.key} name={f.key} rows={3} defaultValue={c[f.key]} />
              ) : f.type === "image" ? (
                <ImageField name={f.key} defaultValue={c[f.key]} />
              ) : (
                <input id={f.key} name={f.key} defaultValue={c[f.key]} />
              )}
              {f.hint && <small className="muted">{f.hint}</small>}
            </div>
          ))}
        </fieldset>
      ))}

      <div className="bar-top">
        <span />
        <button className="btn dark" type="submit">
          Guardar alterações
        </button>
      </div>
    </form>
  );
}
