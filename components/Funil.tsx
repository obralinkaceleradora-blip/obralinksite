// Funil ATRAÇÃO → ORÇAMENTO → VENDA (Proposta p9). Pontos descem em CSS puro.
const ETAPAS = [
  { nome: "Atração", nota: "Aqui entra o marketing" },
  { nome: "Orçamento", nota: "Processo de vendas" },
  { nome: "Venda", nota: "Processo de vendas" },
];

export function Funil() {
  return (
    <div className="funil" aria-label="Funil de vendas: atração, orçamento e venda">
      <div className="funil-pontos" aria-hidden>
        {Array.from({ length: 14 }).map((_, i) => (
          <i key={i} style={{ ["--i" as string]: i, ["--x" as string]: `${(i * 37) % 100}%` }} />
        ))}
      </div>
      {ETAPAS.map((e, i) => (
        <div key={e.nome} className={`funil-etapa funil-etapa-${i}`}>
          <span className="funil-nome">{e.nome}</span>
          <span className="funil-nota">{e.nota}</span>
        </div>
      ))}
    </div>
  );
}
