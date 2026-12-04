"use client";
import { useEffect } from "react";

// Revela os blocos com a classe "revelar" quando entram na tela.
// Sem JavaScript (ou com "reduzir movimento" ligado), tudo aparece normalmente.
export default function Animacoes() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".revelar"));
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("visivel"));
      return;
    }
    document.documentElement.classList.add("anima");
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return null;
}
