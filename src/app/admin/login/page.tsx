import SubmitButton from "@/components/SubmitButton";
import { login } from "../auth-actions";

export default function LoginPage({ searchParams }: { searchParams: { erro?: string } }) {
  return (
    <form action={login} className="login">
      <span className="mono" aria-hidden>R/C</span>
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
      <SubmitButton>Entrar</SubmitButton>
    </form>
  );
}
