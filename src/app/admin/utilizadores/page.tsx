import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { saveAdmin, deleteAdmin } from "../actions";

const ERROS: Record<string, string> = {
  email: "Email inválido.",
  senha: "A palavra-passe precisa de pelo menos 10 caracteres.",
  eu: "Não pode apagar a sua própria conta.",
  ultimo: "Tem de existir pelo menos um administrador.",
};

export default async function Utilizadores({ searchParams }: { searchParams: { ok?: string; erro?: string } }) {
  const me = await requireAdmin();
  const users = await db.adminUser.findMany({ orderBy: { createdAt: "asc" } });

  return (
    <>
      <h1>Utilizadores</h1>
      {searchParams.ok && <p className="ok" role="status">Alterações guardadas.</p>}
      {searchParams.erro && <p className="err" role="alert">{ERROS[searchParams.erro] ?? "Não foi possível guardar."}</p>}

      <table className="tbl">
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                {u.id !== me.id && (
                  <form action={deleteAdmin}>
                    <input type="hidden" name="id" value={u.id} />
                    <button className="btn danger sm" type="submit">Apagar</button>
                  </form>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Adicionar ou alterar utilizador</h2>
      <p className="muted">Se o email já existir, o nome e a palavra-passe são actualizados (deixe a palavra-passe vazia para a manter).</p>
      <form action={saveAdmin} className="item">
        <div className="two">
          <label>Nome<input name="name" /></label>
          <label>Email<input name="email" type="email" required /></label>
        </div>
        <label>Palavra-passe<input name="password" type="password" minLength={10} autoComplete="new-password" /></label>
        <button className="btn dark" type="submit">Guardar utilizador</button>
      </form>
    </>
  );
}
