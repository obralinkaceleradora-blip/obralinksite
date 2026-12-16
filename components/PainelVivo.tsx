"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Store, Megaphone, TrendingUp } from "lucide-react";

// Painel ilustrativo do Sistema ObraLink. Números de exemplo, avisados na tela.
type Evento = { tipo: "orcamento" | "venda"; canal: "WhatsApp" | "Balcão" | "Anúncio"; item: string; valor: number };

const EVENTOS: Evento[] = [
  { tipo: "orcamento", canal: "Anúncio", item: "Tinta + acessórios", valor: 1480 },
  { tipo: "venda", canal: "Balcão", item: "Porcelanato 60x60", valor: 6920 },
  { tipo: "orcamento", canal: "WhatsApp", item: "Material básico", valor: 3210 },
  { tipo: "venda", canal: "WhatsApp", item: "Kit banheiro", valor: 2350 },
  { tipo: "orcamento", canal: "Anúncio", item: "Madeiramento", valor: 4870 },
  { tipo: "venda", canal: "Balcão", item: "Impermeabilizante", valor: 1190 },
];

const META = 200000;
const BASE = 151400;
const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

const Canal = ({ canal }: { canal: Evento["canal"] }) => {
  const I = canal === "WhatsApp" ? MessageCircle : canal === "Balcão" ? Store : Megaphone;
  return <I aria-hidden size={15} strokeWidth={2} />;
};

export function PainelVivo() {
  const ref = useRef<HTMLDivElement>(null);
  const [lista, setLista] = useState<(Evento & { k: number })[]>(EVENTOS.slice(0, 3).map((e, i) => ({ ...e, k: i })));
  const [faturado, setFaturado] = useState(BASE + 6920);
  const [ativo, setAtivo] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtivo(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!ativo || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 3;
    const t = setInterval(() => {
      const ev = EVENTOS[n % EVENTOS.length];
      setLista((l) => [{ ...ev, k: n }, ...l].slice(0, 3));
      if (ev.tipo === "venda") setFaturado((f) => (f + ev.valor > META * 0.97 ? BASE : f + ev.valor));
      n++;
    }, 2600);
    return () => clearInterval(t);
  }, [ativo]);

  const pct = Math.min(1, faturado / META);
  const segs = 24;
  const acesos = Math.round(pct * segs);

  return (
    <div ref={ref} className="painel" role="img" aria-label="Exemplo do painel do Sistema ObraLink com meta do mês, faturamento e orçamentos chegando">
      <div className="painel-topo">
        <span className="painel-pontos" aria-hidden>
          <i /> <i /> <i />
        </span>
        <span>Sistema ObraLink · painel do mês</span>
        <span className="painel-aviso">dados ilustrativos</span>
      </div>
      <div className="painel-corpo">
        <div className="painel-kpis">
          <div className="kpi">
            <span className="kpi-l">Meta do mês</span>
            <strong className="kpi-v tabular">{brl(META)}</strong>
          </div>
          <div className="kpi">
            <span className="kpi-l">Faturado</span>
            <strong className="kpi-v tabular">{brl(faturado)}</strong>
          </div>
          <div className="kpi kpi-destaque">
            <span className="kpi-l">
              <TrendingUp aria-hidden size={14} strokeWidth={2.2} /> Projeção
            </span>
            <strong className="kpi-v tabular">{brl(Math.round(faturado * 1.21))}</strong>
          </div>
        </div>
        <div className="painel-meta" aria-hidden>
          {Array.from({ length: segs }).map((_, i) => (
            <span key={i} className={i < acesos ? "on" : ""} />
          ))}
          <em className="tabular">{Math.round(pct * 100)}% da meta</em>
        </div>
        <ul className="painel-lista">
          {lista.map((e) => (
            <li key={e.k} className={`evento evento-${e.tipo}`}>
              <span className="evento-canal">
                <Canal canal={e.canal} />
              </span>
              <span className="evento-txt">
                <b>{e.tipo === "venda" ? "Venda fechada" : "Novo orçamento"}</b>
                <small>
                  {e.item} · {e.canal}
                </small>
              </span>
              <span className="evento-valor tabular">{brl(e.valor)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
