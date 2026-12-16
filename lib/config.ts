// Tudo que depende de aprovação ou de dado do dono mora aqui.
// Bloco desligado não é renderizado (não fica escondido no HTML).

export const config = {
  // [PENDENTE] número do WhatsApp com DDI e DDD, só dígitos. Ex.: "5551999999999"
  whatsapp: "",
  mensagemWhatsapp:
    "Olá! Quero o diagnóstico comercial da minha loja. (Página: site)",
  instagram: "", // [PENDENTE] ex.: "https://instagram.com/obralink"
  // Razão social e CNPJ saíram do rodapé a pedido do Gabriel (16/12). O atalho de WhatsApp do rodapé
  // só aparece quando o número acima estiver preenchido.

  // Travas: ligue só depois do ok do dono.
  mostrarParceiros: true, // [APROVAR] logos e nomes dos parceiros (Proposta p3)
  mostrarResultados: true, // [APROVAR] números das ações (Proposta p19 a p21)
  mostrarPreco: false, // [DECIDIR] ObraLink Pro R$ 2.997/mês (Proposta p24)
  mostrarQuemConduz: false, // retirado a pedido do Gabriel em 16/12 ("essa sessão pode tirar")
  mostrarGestao: false, // cartões Sistema ObraLink, ObraLink Academy e Acompanhamento anual: trocados pelo Ecossistema em 16/12
};

export function linkWhatsapp(extra?: string) {
  const texto = extra ? `${config.mensagemWhatsapp}\n\n${extra}` : config.mensagemWhatsapp;
  if (!config.whatsapp) return "#diagnostico";
  return `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(texto)}`;
}
