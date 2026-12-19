"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { indicadores, avaliar, formatar } from "@/lib/indicadores";
import { linkWhatsapp } from "@/lib/config";

const CORES = ["var(--ruim)", "var(--razoavel)", "var(--bom)", "var(--otimo)"];

function Medidor({ nivel, degrau, degraus }: { nivel: number; degrau: number; degraus: number }) {
  const N = 12;
  const acesos = Math.round(((degrau + 1) / degraus) * N);
  return (
    <svg viewBox="0 0 100 56" className="medidor" aria-hidden>
      {Array.from({ length: N }).map((_, i) => {
        const ang = -90 + (i / (N - 1)) * 180;
        return (
          <line
            key={i}
            x1="50"
            y1="8"
            x2="50"
            y2="17"
            transform={`rotate(${ang} 50 50)`}
            strokeWidth="5.2"
            strokeLinecap="round"
            style={{ stroke: i < acesos ? CORES[nivel] : "rgba(6,48,9,.12)", transition: "stroke .3s" }}
          />
        );
      })}
    </svg>
  );
}

export function Diagnostico() {
  const [vals, setVals] = useState<Record<string, number>>(Object.fromEntries(indicadores.map((i) => [i.id, i.inicial])));
  // o veredito só aparece depois que a pessoa mexe no indicador: o número inicial não é o da loja dela
  const [tocados, setTocados] = useState<Record<string, boolean>>({});
  const res = useMemo(() => indicadores.map((i) => ({ ind: i, v: vals[i.id], ...avaliar(i, vals[i.id]) })), [vals]);
  const resumo = res.map((r) => `${r.ind.nome}: ${formatar(r.ind, r.v)} (${r.rotulo})`).join("\n");

  return (
    <div className="diag">
      <div className="diag-grade">
        {res.map(({ ind, v, nivel, rotulo, degrau, degraus }) => (
          <div className="diag-item" key={ind.id}>
            <div className="diag-cabeca">
              <label htmlFor={`d-${ind.id}`}>{ind.nome}</label>
              <output htmlFor={`d-${ind.id}`} className="diag-valor tabular">
                {formatar(ind, v)}
              </output>
            </div>
            <input
              id={`d-${ind.id}`}
              type="range"
              min={ind.min}
              max={ind.max}
              step={ind.passo}
              value={v}
              onChange={(e) => {
                setVals((s) => ({ ...s, [ind.id]: Number(e.target.value) }));
                setTocados((s) => (s[ind.id] ? s : { ...s, [ind.id]: true }));
              }}
              style={{ ["--p" as string]: `${((v - ind.min) / (ind.max - ind.min)) * 100}%` }}
              aria-describedby={`h-${ind.id}`}
            />
            <div className="diag-rodape">
              <Medidor nivel={nivel} degrau={tocados[ind.id] ? degrau : -1} degraus={degraus} />
              {tocados[ind.id] ? (
                <span className="diag-rotulo" style={{ color: CORES[nivel] }} aria-live="polite">
                  {rotulo}
                </span>
              ) : (
                <span className="diag-rotulo diag-rotulo-espera" aria-live="polite">
                  Arraste para ver
                </span>
              )}
            </div>
            <p className="diag-ajuda" id={`h-${ind.id}`}>
              {ind.ajuda}
            </p>
          </div>
        ))}
      </div>
      <div className="diag-acao">
        <p>As faixas vêm da tabela de indicadores que a ObraLink usa no diagnóstico das lojas.</p>
        <a className="botao botao-verde" href={linkWhatsapp(`Meus números:\n${resumo}`)}>
          Quero o diagnóstico completo <ArrowRight aria-hidden size={18} strokeWidth={2.4} />
        </a>
      </div>
    </div>
  );
}
