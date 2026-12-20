"use client";

import { useEffect, useRef, useState } from "react";
import { Layers, Gauge, MessagesSquare } from "lucide-react";

// Ecossistema ObraLink: três cartões (Método, Pro e CRM) que se juntam e viram "Meta batida", em ciclo.
// O desenho e o motion vêm da moldura "Ecossistema ObraLink" do Figma. Sem movimento (acessibilidade ou ?estatico) ficam os três cartões.
const N = 24;
const CARTOES = [
  { n: "01", rotulo: "Método", nome: "Método ObraLink", sub: "4 pilares", txt: "Conectando a sua loja ao cliente certo todos os dias. Nosso método é composto por 4 pilares.", href: "#metodo", Icone: Layers, tom: "ambar" },
  { n: "02", rotulo: "Gestão", nome: "ObraLink Pro", sub: "Sistema de gestão", txt: "Sua loja no ritmo da meta, todo dia.", href: "#sistema", Icone: Gauge, tom: "verde" },
  { n: "03", rotulo: "CRM", nome: "ObraLink CRM", sub: "CRM oficial", txt: "ObraLink CRM: o CRM próprio da ObraLink para lojas de material de construção.", href: "#crm", Icone: MessagesSquare, tom: "claro" },
] as const;

export function Ecossistema() {
  const ref = useRef<HTMLDivElement>(null);
  const [visto, setVisto] = useState(false);
  const [meta, setMeta] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // no celular o palco é alto (três cartões empilhados): a virada só começa com ele quase todo na tela, para o resultado não aparecer cortado
    const estreito = window.matchMedia("(max-width: 860px)").matches;
    const limiar = estreito ? Math.min(0.8, (window.innerHeight * 0.85) / Math.max(el.offsetHeight, 1)) : 0.45;
    const io = new IntersectionObserver(([e]) => setVisto(e.isIntersecting && e.intersectionRatio >= limiar - 0.02), { threshold: [0, limiar] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // ciclo: os cartões ficam 4 s, viram "Meta batida" por 3,6 s e voltam; fora da tela o ciclo para nos cartões
  useEffect(() => {
    if (!visto || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.search.includes("estatico")) {
      setMeta(false);
      return;
    }
    const t = window.setTimeout(() => setMeta((m) => !m), meta ? 3600 : 4000);
    return () => window.clearTimeout(t);
  }, [visto, meta]);

  return (
    <div className="eco">
      <div className="eco-cabeca revela">
        <h2>
          Ecossistema <span className="acento">ObraLink</span>
        </h2>
        <ul className="eco-formula" aria-label="Método ObraLink mais ObraLink Pro mais ObraLink CRM">
          <li className="eco-pilula eco-p1">Método ObraLink</li>
          <li className="eco-mais" aria-hidden>
            +
          </li>
          <li className="eco-pilula eco-p2">ObraLink Pro</li>
          <li className="eco-mais" aria-hidden>
            +
          </li>
          <li className="eco-pilula eco-p3">ObraLink CRM</li>
        </ul>
      </div>
      {/* a classe de entrada (revela) fica num elemento que o React não reescreve; o palco troca de classe a cada virada */}
      <div className="revela">
      <div ref={ref} className={`eco-palco ${meta ? "eco-em-meta" : ""}`}>
        <div className="eco-cartoes">
          {CARTOES.map((c, i) => (
            <a key={c.nome} className={`eco-cartao eco-${c.tom}`} href={c.href} style={{ "--k": 1 - i } as React.CSSProperties} tabIndex={meta ? -1 : undefined}>
              <span className="eco-icone" aria-hidden>
                <c.Icone size={26} strokeWidth={2} />
              </span>
              <span className="eco-rotulo">
                {c.n} · {c.rotulo}
              </span>
              <h3>{c.nome}</h3>
              <span className="eco-sub">{c.sub}</span>
              <p>{c.txt}</p>
            </a>
          ))}
        </div>
        <div className="eco-meta" aria-hidden>
          <div className="eco-meta-bloco">
            <span className="eco-selo">
              <svg viewBox="0 0 100 100">
                {Array.from({ length: N }).map((_, i) => (
                  <line key={i} x1={50} y1={4.5} x2={50} y2={14} transform={`rotate(${(i / N) * 360} 50 50)`} stroke="var(--ambar)" strokeWidth={6.6} strokeLinecap="round" style={{ "--i": i } as React.CSSProperties} />
                ))}
              </svg>
              <b>100%</b>
            </span>
            <span className="eco-meta-txt">
              <strong>Meta batida</strong>
              <span>Método ObraLink + ObraLink Pro + ObraLink CRM</span>
            </span>
          </div>
        </div>
        <p className="so-leitor">Método ObraLink + ObraLink Pro + ObraLink CRM = Meta batida</p>
      </div>
      </div>
    </div>
  );
}
