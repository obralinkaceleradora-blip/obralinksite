"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";

// Telas do Figma "ObraLink Pro — Redesign". Legendas: o subtítulo da própria tela;
// as marcadas [INVENTADO] no COPY-RASCUNHO foram escritas a partir dos rótulos da tela.
const TELAS = [
  { nome: "Dashboard", img: "01-dashboard", legenda: "Meta do mês, ritmo ideal e projeção de fechamento." },
  { nome: "Rotina do vendedor", img: "04-rotina", legenda: "Checklist diário de execução comercial." },
  { nome: "Minha meta do mês", img: "05-meta", legenda: "Meta mensal, dias úteis e peso de cada semana." },
  { nome: "Clube do Profissional", img: "08-clube", legenda: "Membros, indicações e bonificação." },
  { nome: "Calendário de ações", img: "15-calendario", legenda: "Ações comerciais e de marketing planejadas com a ObraLink." },
  { nome: "Guia de atendimento", img: "09-guia", legenda: "Script e orientação oficial enviados pela ObraLink." },
];

export function TourPro() {
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const abas = useRef<HTMLDivElement>(null);
  const pilula = useRef<HTMLSpanElement>(null);
  const [visto, setVisto] = useState(false);
  const [pronta, setPronta] = useState(false);

  // a pílula âmbar mora atrás das abas e desliza até a aba ativa
  useEffect(() => {
    const lista = abas.current;
    const p = pilula.current;
    if (!lista || !p) return;
    const medir = () => {
      const aba = lista.children[a] as HTMLElement | undefined;
      if (!aba) return;
      p.style.width = `${aba.offsetWidth}px`;
      p.style.height = `${aba.offsetHeight}px`;
      p.style.transform = `translate(${aba.offsetLeft}px, ${aba.offsetTop}px)`;
    };
    medir();
    const liga = requestAnimationFrame(() => setPronta(true));
    const ro = new ResizeObserver(medir);
    ro.observe(lista);
    document.fonts?.ready.then(medir).catch(() => {});
    return () => {
      cancelAnimationFrame(liga);
      ro.disconnect();
    };
  }, [a]);

  // no celular as abas rolam de lado: a aba ativa vem para o meio, sem mexer na rolagem da página
  useEffect(() => {
    const lista = abas.current;
    const aba = lista?.children[a] as HTMLElement | undefined;
    if (!lista || !aba || lista.scrollWidth <= lista.clientWidth) return;
    const pos = aba.getBoundingClientRect().left - lista.getBoundingClientRect().left + lista.scrollLeft;
    const alvo = Math.max(0, pos - (lista.clientWidth - aba.offsetWidth) / 2);
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lista.scrollTo({ left: alvo, behavior: suave ? "smooth" : "auto" });
  }, [a]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisto(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !visto || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.search.includes("estatico")) return;
    const t = setInterval(() => setA((x) => (x + 1) % TELAS.length), 5200);
    return () => clearInterval(t);
  }, [auto, visto]);

  const t = TELAS[a];
  return (
    <div className={`tour ${auto ? "" : "tour-manual"} ${pronta ? "tour-pronta" : ""}`} ref={ref}>
      <div className="tour-abas" ref={abas} role="tablist" aria-label="Telas do ObraLink Pro">
        {TELAS.map((x, i) => (
          <button
            key={x.nome}
            role="tab"
            aria-selected={a === i}
            aria-controls="tour-tela"
            id={`tour-aba-${i}`}
            className={`tour-aba ${a === i ? "ativa" : ""}`}
            onClick={() => {
              setA(i);
              setAuto(false);
            }}
          >
            {x.nome}
            {a === i && auto && <span className="tour-tempo" aria-hidden key={a} />}
          </button>
        ))}
        <span className="tour-pilula" ref={pilula} aria-hidden />
      </div>
      <p className="tour-legenda" aria-live="polite">
        {t.legenda}
      </p>
      <div className="tour-moldura" id="tour-tela" role="tabpanel" aria-labelledby={`tour-aba-${a}`}>
        <div className="janela-topo" aria-hidden>
          <i /> <i /> <i />
          <span>ObraLink Pro · {t.nome}</span>
        </div>
        <div className="tour-telas">
          {TELAS.map((x, i) => (
            <img
              key={x.img}
              src={`/img/pro/${x.img}.webp`}
              alt={i === a ? `Tela ${x.nome} do ObraLink Pro` : ""}
              aria-hidden={i !== a}
              className={i === a ? "ativa" : ""}
              width={1440}
              height={900}
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
