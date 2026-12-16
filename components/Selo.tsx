"use client";

import { useEffect, useRef, useState } from "react";

// O selo de aceleração da ObraLink: 24 barras que acendem até a meta (100%).
type Props = {
  size?: number;
  alvo?: number; // 0 a 1
  duracao?: number; // ms
  className?: string;
  tom?: "ambar" | "verde";
  aoVer?: boolean; // anima só quando entra na tela
  rotulo?: string;
};

const N = 24;

export function Selo({ size = 640, alvo = 1, duracao = 2400, className = "", tom = "ambar", aoVer = true, rotulo }: Props) {
  const ref = useRef<SVGSVGElement>(null);
  const [aceso, setAceso] = useState(aoVer ? 0 : Math.round(alvo * N));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = Math.round(alvo * N);
    if (reduz || window.location.search.includes("estatico")) {
      setAceso(total);
      return;
    }
    let raf = 0;
    let ini = 0;
    const rodar = (t: number) => {
      if (!ini) ini = t;
      const p = Math.min(1, (t - ini) / duracao);
      const e = 1 - Math.pow(1 - p, 3);
      setAceso(Math.round(e * total));
      if (p < 1) raf = requestAnimationFrame(rodar);
    };
    if (!aoVer) {
      raf = requestAnimationFrame(rodar);
      return () => cancelAnimationFrame(raf);
    }
    setAceso(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          raf = requestAnimationFrame(rodar);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [alvo, duracao, aoVer]);

  const c = 50;
  const cor = tom === "ambar" ? "var(--ambar)" : "var(--verde-2)";
  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role={rotulo ? "img" : undefined}
      aria-label={rotulo}
      aria-hidden={rotulo ? undefined : true}
    >
      {Array.from({ length: N }).map((_, i) => {
        const ang = (i / N) * 360;
        const on = i < aceso;
        return (
          <line
            key={i}
            x1={c}
            y1={4.5}
            x2={c}
            y2={14}
            transform={`rotate(${ang} ${c} ${c})`}
            stroke={cor}
            strokeWidth={6.6}
            strokeLinecap="round"
            style={{
              opacity: on ? 1 : 0.16,
              transition: "opacity .35s cubic-bezier(.16,1,.3,1)",
            }}
          />
        );
      })}
    </svg>
  );
}
