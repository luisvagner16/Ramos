"use client";

import { useEffect, useRef } from "react";
import { useFormState } from "react-dom";
import { submitInquiry, type InquiryState } from "@/app/actions";
import SubmitButton from "./SubmitButton";

type Name = "name" | "email" | "phone" | "message";

export default function InquiryForm({ services, selected }: { services: string[]; selected: string }) {
  const [state, action] = useFormState<InquiryState, FormData>(submitInquiry, { errors: {}, values: {} });
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    form.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  const field = (name: Name) => ({
    id: name,
    name,
    defaultValue: state.values[name] ?? "",
    "aria-invalid": state.errors[name] ? true : undefined,
    "aria-describedby": state.errors[name] ? `${name}-erro` : undefined,
  });
  const error = (name: Name) =>
    state.errors[name] && (
      <p className="err" id={`${name}-erro`}>
        {state.errors[name]}
      </p>
    );

  return (
    <form ref={form} action={action} className="panel form" noValidate>
      {state.errors.form && (
        <p className="err" role="alert">
          {state.errors.form}
        </p>
      )}
      <div className="field">
        <label htmlFor="name">Nome</label>
        <input {...field("name")} required maxLength={120} autoComplete="name" />
        {error("name")}
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="email">Email</label>
          <input {...field("email")} type="email" required maxLength={160} autoComplete="email" />
          {error("email")}
        </div>
        <div className="field">
          <label htmlFor="phone">Telefone (opcional)</label>
          <input {...field("phone")} type="tel" maxLength={40} autoComplete="tel" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="service">Serviço</label>
        <select id="service" name="service" defaultValue={state.values.service ?? selected}>
          <option value="">Ainda não sei</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="message">Mensagem</label>
        <textarea {...field("message")} rows={6} required maxLength={4000} />
        {error("message")}
      </div>
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
      <SubmitButton>Enviar pedido</SubmitButton>
    </form>
  );
}
