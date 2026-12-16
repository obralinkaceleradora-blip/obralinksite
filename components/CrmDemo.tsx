"use client";

import { useEffect, useRef } from "react";

// Animação do ObraLink CRM feita no Figma (arquivo do site, quadros "CRM ObraLink · animação do funil")
// e exportada em vídeo: uma versão para telas largas e outra para celular.
// Nomes, telefones e valores são fictícios. Sem movimento (acessibilidade ou ?estatico) fica o quadro final.
export function CrmDemo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.location.search.includes("estatico")) return;
    // uma versão para telas largas e outra para celular; troca se a largura mudar (girar o aparelho, redimensionar)
    const celular = window.matchMedia("(max-width: 720px)");
    let visivel = false;
    const escolher = () => {
      v.src = celular.matches ? "/video/crm-mobile.mp4" : "/video/crm-desktop.mp4";
      if (visivel) v.play().catch(() => {});
    };
    escolher();
    celular.addEventListener("change", escolher);
    const io = new IntersectionObserver(
      ([e]) => {
        visivel = e.isIntersecting;
        if (visivel) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(v);
    return () => {
      io.disconnect();
      celular.removeEventListener("change", escolher);
    };
  }, []);

  return (
    <figure className="crm">
      <div className="crm-moldura">
        <picture>
          <source media="(max-width: 720px)" srcSet="/img/crm/crm-mobile.webp" />
          <img src="/img/crm/crm-desktop.webp" alt="Funil de vendas do ObraLink CRM: um lead entra, passa pelas etapas de atendimento e orçamento e chega à venda" loading="lazy" />
        </picture>
        <video ref={ref} muted loop playsInline preload="none" aria-hidden />
      </div>
      <figcaption className="tela-legenda">Demonstração com nomes e valores fictícios</figcaption>
    </figure>
  );
}
