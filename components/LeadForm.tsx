"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Props = { lojas: string[]; cta: string; refCodigo?: string; destaque?: string };

const CHAVES = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_adset", "fbclid", "gclid"];

function lerCookie(nome: string) {
  return document.cookie.split("; ").find((c) => c.startsWith(nome + "="))?.split("=")[1] ?? "";
}

export default function LeadForm({ lojas, cta, refCodigo, destaque }: Props) {
  const router = useRouter();
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const [ref, setRef] = useState(refCodigo ?? "");

  useEffect(() => {
    try {
      if (refCodigo) localStorage.setItem("ref_indicacao", refCodigo);
      else setRef(localStorage.getItem("ref_indicacao") ?? "");
    } catch {}
  }, [refCodigo]);

  function mascara(e: React.ChangeEvent<HTMLInputElement>) {
    const d = e.target.value.replace(/\D/g, "").slice(0, 11);
    e.target.value =
      d.length > 6 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length > 2 ? `(${d.slice(0, 2)}) ${d.slice(2)}` : d;
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro("");
    const f = new FormData(e.currentTarget);
    if (f.get("site")) return; // armadilha para robôs
    const url = new URLSearchParams(window.location.search);
    const rastreio: Record<string, string> = {};
    for (const k of CHAVES) if (url.get(k)) rastreio[k] = url.get(k)!;
    for (const k of ["_fbp", "_fbc"]) if (lerCookie(k)) rastreio[k] = lerCookie(k);
    setEnviando(true);
    try {
      const r = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: f.get("nome"),
          telefone: f.get("telefone"),
          email: f.get("email"),
          loja: f.get("loja"),
          aceite: f.get("aceite") === "on",
          ref,
          rastreio,
        }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.erro || "Não foi possível enviar.");
      const w = window as unknown as { fbq?: (...a: unknown[]) => void; dataLayer?: unknown[] };
      w.fbq?.("track", "Lead", {}, { eventID: `lead_${j.codigo}` });
      w.dataLayer?.push({ event: "lead", origem: ref ? "indicacao" : "anuncio" });
      router.push(`/obrigado?c=${encodeURIComponent(j.codigo)}`);
    } catch (err) {
      setErro((err as Error).message);
      setEnviando(false);
    }
  }

  return (
    <form className="lead" onSubmit={enviar}>
      <label>
        Nome completo
        <input name="nome" required autoComplete="name" placeholder="Seu nome" />
      </label>
      <label>
        WhatsApp
        <input name="telefone" required inputMode="tel" autoComplete="tel" placeholder="(81) 99999-9999" onChange={mascara} />
      </label>
      <label>
        E-mail (opcional)
        <input name="email" type="email" autoComplete="email" placeholder="voce@email.com" />
      </label>
      <label>
        Loja de preferência
        <select name="loja" required defaultValue="">
          <option value="" disabled>Escolha a loja</option>
          {lojas.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
      <input className="oculto" name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="aceite">
        <input type="checkbox" name="aceite" required />
        <span>
          Aceito receber contato pelo WhatsApp e concordo com a <a href="/privacidade" target="_blank">política de privacidade</a> e o{" "}
          <a href="/regulamento" target="_blank">regulamento</a>.
        </span>
      </label>
      {erro && <div className="erro">{erro}</div>}
      <div className={destaque ? "cta-linha" : undefined}>
        <button className="botao brilho" disabled={enviando}>{enviando ? "Enviando..." : cta}</button>
        {destaque && (
          <span className="chip-desconto">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.5" /></svg>
            {destaque}
          </span>
        )}
      </div>
    </form>
  );
}
