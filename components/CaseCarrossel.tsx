"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Carrossel do case Matheus Center publicado no Instagram da ObraLink (15/10/2026), lâmina por lâmina.
const LAMINAS = [
  "Fachada da Matheus Center: essa loja saiu de 120K para 255K de faturamento em 5 meses",
  "R$ 120 mil por mês, mas a loja podia ir muito além. Foi aí que entrou a ObraLink",
  "A transformação começou dentro da loja: equipe treinada, metas e rotina comercial, atendimento estruturado",
  "Campanhas gerando pedidos de orçamento, feirões e ações estratégicas e Clube do Profissional Parceiro",
  "A ObraLink acompanha a operação de perto: análise de resultados, treinamentos contínuos e suporte direto ao dono da loja",
  "De R$ 120 mil para R$ 255 mil: o faturamento cresceu 112,5%",
  "Em uma cidade com menos de 10 mil habitantes, a Matheus Center provou que o tamanho da cidade não limita a ambição de uma loja",
];

export function CaseCarrossel() {
  const trilho = useRef<HTMLDivElement>(null);
  const atual = useRef(0);
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);
  const [visto, setVisto] = useState(false);

  const ir = (i: number) => {
    const el = trilho.current;
    if (!el) return;
    const n = (i + LAMINAS.length) % LAMINAS.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const aoRolar = () => {
      const n = Math.round(el.scrollLeft / el.clientWidth);
      atual.current = n;
      setA(n);
    };
    el.addEventListener("scroll", aoRolar, { passive: true });
    const io = new IntersectionObserver(([e]) => setVisto(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => {
      el.removeEventListener("scroll", aoRolar);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!auto || !visto || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.search.includes("estatico")) return;
    const t = setInterval(() => ir(atual.current + 1), 4200);
    return () => clearInterval(t);
  }, [auto, visto]);

  const parar = () => setAuto(false);

  return (
    <div className="carrossel" role="group" aria-roledescription="carrossel" aria-label="Case Matheus Center em 7 lâminas">
      <div className="carrossel-trilho" ref={trilho} onPointerDown={parar} onWheel={parar} tabIndex={0}>
        {LAMINAS.map((alt, i) => (
          <img key={i} src={`/img/case-matheus/${String(i + 1).padStart(2, "0")}.webp`} alt={alt} width={1080} height={1339} loading="lazy" />
        ))}
      </div>
      <div className="carrossel-barra">
        <button
          type="button"
          aria-label="Lâmina anterior"
          onClick={() => {
            parar();
            ir(a - 1);
          }}
        >
          <ChevronLeft aria-hidden size={20} strokeWidth={2.6} />
        </button>
        <div className="carrossel-pontos" aria-hidden>
          {LAMINAS.map((_, i) => (
            <i key={i} className={i === a ? "ativo" : ""} />
          ))}
        </div>
        <button
          type="button"
          aria-label="Próxima lâmina"
          onClick={() => {
            parar();
            ir(a + 1);
          }}
        >
          <ChevronRight aria-hidden size={20} strokeWidth={2.6} />
        </button>
      </div>
    </div>
  );
}
