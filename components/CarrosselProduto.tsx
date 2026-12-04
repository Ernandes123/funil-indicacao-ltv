"use client";

import { useEffect, useRef, useState } from "react";

// Carrossel de fotos de um card da vitrine: troca sozinho, tem setas,
// bolinhas e aceita arrastar com o dedo no celular.
export default function CarrosselProduto({ titulo, imagens, atraso = 0 }: { titulo: string; imagens: string[]; atraso?: number }) {
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const toqueX = useRef<number | null>(null);
  const total = imagens.length;

  useEffect(() => {
    if (total < 2 || pausado) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let intervalo: ReturnType<typeof setInterval> | undefined;
    const inicio = setTimeout(() => {
      intervalo = setInterval(() => setAtual((a) => (a + 1) % total), 3800);
    }, atraso);
    return () => {
      clearTimeout(inicio);
      if (intervalo) clearInterval(intervalo);
    };
  }, [total, pausado, atraso]);

  const ir = (n: number) => setAtual((n + total) % total);

  return (
    <div
      className="carrossel"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onTouchStart={(e) => { toqueX.current = e.touches[0].clientX; setPausado(true); }}
      onTouchEnd={(e) => {
        if (toqueX.current === null) return;
        const dx = e.changedTouches[0].clientX - toqueX.current;
        if (Math.abs(dx) > 35) ir(atual + (dx < 0 ? 1 : -1));
        toqueX.current = null;
      }}
    >
      <div className="carrossel-trilho" style={{ transform: `translateX(-${atual * 100}%)` }}>
        {imagens.map((src, k) => (
          <div className="carrossel-item" key={src} aria-hidden={k !== atual}>
            <img src={src} alt={`${titulo}: modelo ${k + 1}`} loading="lazy" draggable={false} />
          </div>
        ))}
      </div>
      {total > 1 && (
        <>
          <button type="button" className="carrossel-seta esq" aria-label="Foto anterior" onClick={() => ir(atual - 1)}>‹</button>
          <button type="button" className="carrossel-seta dir" aria-label="Próxima foto" onClick={() => ir(atual + 1)}>›</button>
          <div className="carrossel-pontos">
            {imagens.map((src, k) => (
              <button type="button" key={src} className={k === atual ? "ativo" : ""} aria-label={`Ver foto ${k + 1}`} onClick={() => ir(k)} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
