import { requireAdmin } from "@/lib/auth";
import { GROUPS, getContent } from "@/lib/content";
import ImageField from "@/components/ImageField";
import SubmitButton from "@/components/SubmitButton";
import { saveContent } from "../actions";

export default async function Conteudo({ searchParams }: { searchParams: { ok?: string } }) {
  await requireAdmin();
  const c = await getContent();

  return (
    <form action={saveContent}>
      <div className="bar-top">
        <h1>Conteúdo do site</h1>
        <SubmitButton>Guardar alterações</SubmitButton>
      </div>
      {searchParams.ok && (
        <p className="ok" role="status">
          Alterações guardadas. O site já está actualizado.
        </p>
      )}

      {GROUPS.map((g, i) => (
        <details key={g.id} className="group" open={i === 0}>
          <summary>{g.title}</summary>
          <div className="group-body">
            {g.fields.map((f) => (
              <div key={f.key} className="field">
                <label htmlFor={f.key}>{f.label}</label>
                {f.type === "textarea" ? (
                  <textarea id={f.key} name={f.key} rows={3} defaultValue={c[f.key]} />
                ) : f.type === "image" ? (
                  <ImageField id={f.key} name={f.key} defaultValue={c[f.key]} />
                ) : (
                  <input id={f.key} name={f.key} defaultValue={c[f.key]} />
                )}
                {f.hint && <small className="muted">{f.hint}</small>}
              </div>
            ))}
          </div>
        </details>
      ))}
    </form>
  );
}
