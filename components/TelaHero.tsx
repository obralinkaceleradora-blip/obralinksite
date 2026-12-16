"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { MessageCircle, Store, Megaphone } from "lucide-react";

// Tela real do ObraLink Pro (Figma "ObraLink Pro — Redesign", 01 · Dashboard)
// com notificações ilustrativas chegando por cima.
type Evento = { tipo: "orcamento" | "venda"; canal: "WhatsApp" | "Balcão" | "Anúncio"; item: string; valor: number };

const EVENTOS: Evento[] = [
  { tipo: "orcamento", canal: "Anúncio", item: "Tinta + acessórios", valor: 1480 },
  { tipo: "venda", canal: "Balcão", item: "Porcelanato 60x60", valor: 6920 },
  { tipo: "orcamento", canal: "WhatsApp", item: "Material básico", valor: 3210 },
  { tipo: "venda", canal: "WhatsApp", item: "Kit banheiro", valor: 2350 },
  { tipo: "orcamento", canal: "Anúncio", item: "Madeiramento", valor: 4870 },
  { tipo: "venda", canal: "Balcão", item: "Impermeabilizante", valor: 1190 },
];
const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

function Aviso({ e, lado }: { e: Evento; lado: "esq" | "dir" }) {
  const I = e.canal === "WhatsApp" ? MessageCircle : e.canal === "Balcão" ? Store : Megaphone;
  return (
    <div className={`aviso aviso-${lado} aviso-${e.tipo}`}>
      <span className="aviso-ico">
        <I aria-hidden size={16} strokeWidth={2.2} />
      </span>
      <span className="aviso-txt">
        <b>{e.tipo === "venda" ? "Venda fechada" : "Novo orçamento"}</b>
        <small>
          {e.item} · {e.canal}
        </small>
      </span>
      <span className="aviso-valor tabular">{brl(e.valor)}</span>
    </div>
  );
}

export function TelaHero() {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [visto, setVisto] = useState(false);
  const [celular, setCelular] = useState(false);

  // no celular os avisos passam mais rápido; acompanha a mudança de largura da janela
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const ler = () => setCelular(mq.matches);
    ler();
    mq.addEventListener("change", ler);
    return () => mq.removeEventListener("change", ler);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisto(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visto || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.search.includes("estatico")) return;
    // os mesmos tempos das animações em globals.css: 2,8 s no desktop, 1,8 s no celular (até 720 px)
    const t = setInterval(() => setN((x) => x + 1), celular ? 1800 : 2800);
    return () => clearInterval(t);
  }, [visto, celular]);

  const a = EVENTOS[n % EVENTOS.length];
  const b = EVENTOS[(n + 3) % EVENTOS.length];

  return (
    <div ref={ref} className={`tela ${visto ? "tela-viva" : ""}`}>
      <div className="janela">
        <div className="janela-topo" aria-hidden>
          <i /> <i /> <i />
          <span>ObraLink Pro</span>
        </div>
        <img
          src="/img/pro/01-dashboard.webp"
          alt="Tela de Dashboard do ObraLink Pro com meta do mês, projeção do mês, ticket médio e meta projetada por semana"
          width={1440}
          height={900}
          fetchPriority="high"
        />
      </div>
      <div className="avisos" aria-hidden>
        <Aviso key={`a${n}`} e={a} lado="esq" />
        <Aviso key={`b${n}`} e={b} lado="dir" />
      </div>
      <p className="tela-legenda">Tela do ObraLink Pro · notificações ilustrativas</p>
    </div>
  );
}
