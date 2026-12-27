import { login } from "../auth-actions";

export default function LoginPage({ searchParams }: { searchParams: { erro?: string } }) {
  return (
    <form action={login} className="login">
      <span className="mono">R/C</span>
      <h1>Entrar na administração</h1>
      {searchParams.erro && (
        <p className="err" role="alert">
          Email ou palavra-passe incorrectos.
        </p>
      )}
      <label>
        Email
        <input name="email" type="email" required autoComplete="username" autoFocus />
      </label>
      <label>
        Palavra-passe
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      <button className="btn dark" type="submit">
        Entrar
      </button>
    </form>
  );
}
