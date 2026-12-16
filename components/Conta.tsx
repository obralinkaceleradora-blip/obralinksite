"use client";

import { useEffect, useRef, useState } from "react";

// Número que conta até o valor quando entra na tela. Sem JS, mostra o valor final.
export function Conta({ para, prefixo = "", sufixo = "", casas = 0, duracao = 1600 }: { para: number; prefixo?: string; sufixo?: string; casas?: number; duracao?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(para);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.search.includes("estatico")) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (document.visibilityState !== "visible") return;
        setV(0);
        let ini = 0;
        const go = (t: number) => {
          if (!ini) ini = t;
          const p = Math.min(1, (t - ini) / duracao);
          setV(para * (1 - Math.pow(1 - p, 4)));
          if (p < 1) raf = requestAnimationFrame(go);
        };
        raf = requestAnimationFrame(go);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [para, duracao]);
  return (
    <span ref={ref} className="tabular">
      {prefixo}
      {v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas })}
      {sufixo}
    </span>
  );
}
