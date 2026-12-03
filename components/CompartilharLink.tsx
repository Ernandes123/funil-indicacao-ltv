"use client";
import { useState } from "react";

export default function CompartilharLink({ link, mensagem }: { link: string; mensagem: string }) {
  const [copiado, setCopiado] = useState(false);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(link);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {}
  }
  return (
    <div>
      <div className="linkbox">{link}</div>
      <div style={{ display: "grid", gap: 10 }}>
        <a className="botao verde" href={`https://wa.me/?text=${encodeURIComponent(mensagem)}`} target="_blank" rel="noreferrer">
          Enviar meu link no WhatsApp
        </a>
        <button className="botao contorno" onClick={copiar} type="button">
          {copiado ? "Link copiado!" : "Copiar link"}
        </button>
      </div>
    </div>
  );
}
