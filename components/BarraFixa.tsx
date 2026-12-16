"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { MenuMovel, type Atalho } from "./MenuMovel";

// Barra fina que aparece depois do hero: marca, o selo de 24 barras como progresso da rolagem e o atalho do diagnóstico.
const N = 24;

export function BarraFixa({ href, atalhos, hrefCta, rotuloCta }: { href: string; atalhos: Atalho[]; hrefCta: string; rotuloCta: string }) {
  const [on, setOn] = useState(false);
  const [aceso, setAceso] = useState(0);

  useEffect(() => {
    if (window.location.search.includes("estatico")) return;
    let raf = 0;
    const medir = () => {
      raf = 0;
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setOn(y > window.innerHeight * 0.85);
      setAceso(total > 0 ? Math.min(N, Math.round((y / total) * N)) : 0);
    };
    const pedir = () => {
      if (!raf) raf = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className={`barra ${on ? "barra-on" : ""}`} inert={!on} aria-hidden={!on}>
      <div className="wrap">
        <a className="marca" href="#" aria-label="ObraLink, início">
          <img src="/img/logo-obralink.webp" alt="ObraLink" width={166} height={36} />
        </a>
        <div className="barra-lado">
          <svg className="barra-selo" viewBox="0 0 100 100" aria-hidden>
            {Array.from({ length: N }).map((_, i) => (
              <line
                key={i}
                x1={50}
                y1={5}
                x2={50}
                y2={17}
                transform={`rotate(${(i / N) * 360} 50 50)`}
                stroke="var(--ambar)"
                strokeWidth={7.4}
                strokeLinecap="round"
                style={{ opacity: i < aceso ? 1 : 0.18 }}
              />
            ))}
          </svg>
          <a className="botao botao-ambar barra-cta" href={href}>
            Diagnóstico
          </a>
          <MenuMovel atalhos={atalhos} hrefCta={hrefCta} rotuloCta={rotuloCta} ativo={on} />
        </div>
      </div>
    </div>
  );
}
