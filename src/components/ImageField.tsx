"use client";

import { useState } from "react";

export default function ImageField({ name, defaultValue = "" }: { name: string; defaultValue?: string }) {
  const [url, setUrl] = useState(defaultValue);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      setErr("Imagem acima de 4 MB. Comprima-a primeiro.");
      input.value = "";
      return;
    }
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const r = await fetch("/api/upload", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Falha no envio.");
      setUrl(j.url);
    } catch (x) {
      setErr((x as Error).message);
    } finally {
      setBusy(false);
      input.value = "";
    }
  }

  return (
    <div className="imgfield">
      {url ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt="" />
      ) : (
        <div className="imgfield-empty">Sem imagem</div>
      )}
      <div className="imgfield-ctl">
        <input type="text" name={name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… ou envie um ficheiro" />
        <div className="row">
          <label className="btn ghost">
            {busy ? "A enviar…" : "Enviar imagem"}
            <input type="file" accept="image/*" onChange={onFile} hidden />
          </label>
          {url && (
            <button type="button" className="btn ghost" onClick={() => setUrl("")}>
              Remover
            </button>
          )}
        </div>
        {err && <p className="err">{err}</p>}
      </div>
    </div>
  );
}
