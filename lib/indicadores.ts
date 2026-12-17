// Faixas e rótulos copiados da "ObraLink Diagnóstico INDICADORES.pdf", tabela por tabela.
// A margem bruta tem cinco faixas no PDF (Cenário crítico, Ruim, Mínimo aceitável, Bom, Muito bom);
// as outras três têm quatro. "cor" diz qual das quatro cores a faixa usa quando a tabela tem mais de quatro.

export type Nivel = 0 | 1 | 2 | 3;

export type Indicador = {
  id: string;
  nome: string;
  unidade: "R$" | "%";
  min: number;
  max: number;
  passo: number;
  inicial: number;
  faixas: { ate: number; rotulo: string; cor?: Nivel }[]; // ordenadas da pior para a melhor
  ajuda: string;
};

export const indicadores: Indicador[] = [
  {
    id: "ticket",
    nome: "Ticket médio",
    unidade: "R$",
    min: 50,
    max: 600,
    passo: 5,
    inicial: 140,
    faixas: [
      { ate: 150, rotulo: "Ruim" },
      { ate: 300, rotulo: "Razoável" },
      { ate: 400, rotulo: "Bom" },
      { ate: Infinity, rotulo: "Muito bom" },
    ],
    ajuda: "Faturamento do mês dividido pelo número de vendas.",
  },
  {
    id: "conversao",
    nome: "Conversão de orçamentos",
    unidade: "%",
    min: 10,
    max: 95,
    passo: 1,
    inicial: 55,
    faixas: [
      { ate: 50, rotulo: "Ruim" },
      { ate: 60, rotulo: "Razoável" },
      { ate: 70, rotulo: "Bom" },
      { ate: Infinity, rotulo: "Muito bom" },
    ],
    ajuda: "Quanto do valor orçado virou venda.",
  },
  {
    id: "margem",
    nome: "Margem bruta",
    unidade: "%",
    min: 15,
    max: 55,
    passo: 0.5,
    inicial: 33,
    faixas: [
      { ate: 32, rotulo: "Cenário crítico", cor: 0 },
      { ate: 35, rotulo: "Ruim", cor: 0 },
      { ate: 38, rotulo: "Mínimo aceitável", cor: 1 },
      { ate: 40, rotulo: "Bom", cor: 2 },
      { ate: Infinity, rotulo: "Muito bom", cor: 3 },
    ],
    ajuda: "O que sobra da venda depois do custo da mercadoria.",
  },
  {
    id: "vendedor",
    nome: "Venda por vendedor (mês)",
    unidade: "R$",
    min: 30000,
    max: 300000,
    passo: 5000,
    inicial: 90000,
    faixas: [
      { ate: 100000, rotulo: "Ruim" },
      { ate: 150000, rotulo: "Razoável" },
      { ate: 200000, rotulo: "Bom" },
      { ate: Infinity, rotulo: "Muito bom" },
    ],
    ajuda: "Faturamento do mês dividido pelo número de vendedores.",
  },
];

// nivel = cor (0 a 3); degrau = posição da faixa na tabela, que enche o medidor.
export function avaliar(ind: Indicador, valor: number): { nivel: Nivel; rotulo: string; degrau: number; degraus: number } {
  const i = ind.faixas.findIndex((f) => valor < f.ate);
  const degrau = i === -1 ? ind.faixas.length - 1 : i;
  const faixa = ind.faixas[degrau];
  const nivel = (faixa.cor ?? Math.min(degrau, 3)) as Nivel;
  return { nivel, rotulo: faixa.rotulo, degrau, degraus: ind.faixas.length };
}

export function formatar(ind: Indicador, valor: number) {
  if (ind.unidade === "%") return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
}
