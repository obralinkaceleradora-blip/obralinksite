"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

// Menu do celular: botão de três traços que abre um painel com os atalhos da página e o botão do diagnóstico.
export type Atalho = { href: string; rotulo: string };

export function MenuMovel({ atalhos, hrefCta, rotuloCta, ativo = true }: { atalhos: Atalho[]; hrefCta: string; rotuloCta: string; ativo?: boolean }) {
  const [aberto, setAberto] = useState(false);
  const botao = useRef<HTMLButtonElement>(null);
  const painel = useRef<HTMLDivElement>(null);
  const id = useId();

  // quem hospeda o menu sumiu da tela (a barra fixa recolheu): fecha junto
  useEffect(() => {
    if (!ativo) setAberto(false);
  }, [ativo]);

  useEffect(() => {
    if (!aberto) return;
    const fora = (e: PointerEvent) => {
      const alvo = e.target as Node;
      if (!painel.current?.contains(alvo) && !botao.current?.contains(alvo)) setAberto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAberto(false);
        botao.current?.focus();
      }
    };
    document.addEventListener("pointerdown", fora);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("keydown", tecla);
    };
  }, [aberto]);

  return (
    <>
      <button
        ref={botao}
        type="button"
        className="menu-botao"
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={aberto}
        aria-controls={id}
        onClick={() => setAberto((v) => !v)}
      >
        <i aria-hidden />
        <i aria-hidden />
        <i aria-hidden />
      </button>
      <div ref={painel} id={id} className={`menu-painel ${aberto ? "aberto" : ""}`} inert={!aberto}>
        <nav aria-label="Menu">
          {atalhos.map((a) => (
            <a key={a.href} href={a.href} onClick={() => setAberto(false)}>
              {a.rotulo}
            </a>
          ))}
        </nav>
        <a className="botao botao-ambar" href={hrefCta} onClick={() => setAberto(false)}>
          {rotuloCta} <ArrowRight aria-hidden size={19} strokeWidth={2.4} />
        </a>
      </div>
    </>
  );
}
