"use client";

import { useState } from "react";
import { Check } from "lucide-react";

// Texto dos pilares: Proposta ObraLink p6, p7, p9 e p12.
const PILARES = [
  {
    nome: "Construção Estratégica",
    texto:
      "Construímos o plano personalizado da sua loja. Aqui conectamos dados reais do seu negócio com nossa metodologia, para definir exatamente o que será feito, em qual ordem e com qual objetivo comercial.",
    // etapas como a ObraLink faz hoje na prática (texto do Gabriel, 16/12, segunda versão)
    etapas: [
      "Briefing da sua loja para entender a operação e montar o seu Plano de Ação",
      "Coleta de Acessos: Instagram, Meta, Google",
      "Liberação dos Acessos: ObraLink Pro",
      "Definição das metas de venda por mês e por vendedor",
      "Imersão estratégica com a apresentação do Plano de Ação",
    ],
  },
  {
    nome: "Engrenagem de Vendas",
    texto:
      "Treinamos sua equipe, implementamos o script de vendas, organizamos a rotina do vendedor e colocamos em prática o calendário de campanhas comerciais.",
    etapas: ["Treinamento de vendas", "Implementação do script de vendas", "Rotina do vendedor", "Clube do Profissional", "Calendário de ações", "Implementação do CRM"],
  },
  {
    nome: "Tráfego Pago Estratégico",
    texto:
      "Nosso objetivo é simples: transformar anúncios em orçamentos todos os dias, gerando clientes no balcão e no WhatsApp com consistência e previsibilidade.",
    etapas: ["Implementação do funil de vendas", "Gravação dos criativos (cliente)", "Edição e aprovação", "Configuração das campanhas"],
  },
  {
    nome: "Gestão e Educação",
    texto:
      "Sistema ObraLink Pro de gestão e acompanhamento, suporte no grupo do WhatsApp, planejamento estratégico mensal, check-in analítico semanal, reunião mensal de resultados, ObraLink Academy e masterclass mensal.",
    etapas: ["Sistema ObraLink Pro de gestão", "Check-in analítico semanal", "Reunião mensal de resultados", "Planejamento estratégico mensal", "ObraLink Academy e masterclass"],
  },
];

export function Pilares() {
  const [a, setA] = useState(0);
  const p = PILARES[a];
  return (
    <div className="pilares">
      <div className="pilares-trilho" role="tablist" aria-label="Pilares do Método ObraLink">
        {PILARES.map((x, i) => (
          <button
            key={x.nome}
            role="tab"
            id={`pilar-tab-${i}`}
            aria-selected={a === i}
            aria-controls="pilar-painel"
            className={`pilar-tab ${a === i ? "ativo" : ""} ${i < a ? "feito" : ""}`}
            onClick={() => setA(i)}
          >
            <span className="pilar-n">Pilar {i + 1}</span>
            <span className="pilar-nome">{x.nome}</span>
            <span className="pilar-barra" aria-hidden>
              {Array.from({ length: 6 }).map((_, j) => (
                <i key={j} />
              ))}
            </span>
          </button>
        ))}
      </div>
      <div className="pilar-painel" id="pilar-painel" role="tabpanel" aria-labelledby={`pilar-tab-${a}`} key={a}>
        <p className="pilar-texto">{p.texto}</p>
        <ul className="pilar-etapas">
          {p.etapas.map((e) => (
            <li key={e}>
              <span className="ico-ok" aria-hidden>
                <Check size={15} strokeWidth={3} />
              </span>
              {e}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
