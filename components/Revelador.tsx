"use client";

import { useEffect } from "react";

// Liga a entrada suave das seções. Sem JS, nada fica escondido.
export function Revelador() {
  useEffect(() => {
    document.documentElement.classList.add("js");
    const els = document.querySelectorAll(".revela");
    if (window.location.search.includes("estatico")) {
      document.documentElement.classList.add("estatico");
      els.forEach((el) => el.classList.add("visivel"));
      return;
    }
    // Quem entra na tela no mesmo instante entra em onda: atrasos que encolhem, no máximo cinco passos.
    const ATRASOS = [0, 70, 125, 165, 195];
    const semOnda = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            if (!semOnda) {
              const atraso = ATRASOS[Math.min(n, ATRASOS.length - 1)];
              el.style.transitionDelay = `${atraso}ms`;
              // depois da entrada o atraso sai, para não segurar hover nem outras transições do elemento
              window.setTimeout(() => (el.style.transitionDelay = ""), atraso + 700);
            }
            n++;
            el.classList.add("visivel");
            io.unobserve(el);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
