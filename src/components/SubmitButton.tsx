"use client";

import { useFormStatus } from "react-dom";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { confirm?: string };

/** Botão de envio: bloqueia enquanto grava e, com `confirm`, pergunta antes de avançar. */
export default function SubmitButton({ confirm: question, children, className = "btn primary", ...rest }: Props) {
  const { pending } = useFormStatus();
  return (
    <button
      {...rest}
      type="submit"
      className={className}
      aria-disabled={pending}
      aria-busy={pending}
      onClick={(e) => {
        if (pending || (question && !window.confirm(question))) e.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
