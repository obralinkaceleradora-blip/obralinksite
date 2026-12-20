/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import { ArrowRight, Check, X, ChevronRight, Plus, BadgeCheck, TrendingUp, PiggyBank } from "lucide-react";
import { Selo } from "@/components/Selo";
import { TelaHero } from "@/components/TelaHero";
import { TourPro } from "@/components/TourPro";
import { CrmDemo } from "@/components/CrmDemo";
import { CaseCarrossel } from "@/components/CaseCarrossel";
import { Pilares } from "@/components/Pilares";
import { Funil } from "@/components/Funil";
import { Diagnostico } from "@/components/Diagnostico";
import { Conta } from "@/components/Conta";
import { Revelador } from "@/components/Revelador";
import { BarraFixa } from "@/components/BarraFixa";
import { MenuMovel } from "@/components/MenuMovel";
import { Ecossistema } from "@/components/Ecossistema";
import { config, linkWhatsapp } from "@/lib/config";

// "alt" = altura relativa na faixa: logos mais quadrados ganham altura para pesar igual aos compridos
const PARCEIROS = [
  { src: "/img/parceiros/porto-forte.webp", nome: "Porto Forte Ferragens", alt: 1.25 },
  { src: "/img/parceiros/matheus-center.webp", nome: "Matheus Center", alt: 1.5 },
  { src: "/img/parceiros/rede-construir-codemac.webp", nome: "Rede Construir Codemac", alt: 1.15 },
  { src: "/img/parceiros/decorcolors.webp", nome: "Decorcolors", alt: 0.8 },
  { src: "/img/parceiros/carvalho-acabamentos.webp", nome: "Carvalho Acabamentos", alt: 0.9 },
  { src: "/img/parceiros/silfor.webp", nome: "Silfor Aberturas", alt: 1.5 },
  { src: "/img/parceiros/buri-tintas.webp", nome: "Buri Tintas", alt: 1.6 },
  { src: "/img/parceiros/evolve.webp", nome: "Evolve", alt: 0.7 },
  { src: "/img/parceiros/carvalho-materiais.webp", nome: "Carvalho Materiais de Construção", alt: 0.9 },
];

// dias do calendário de exemplo (Proposta p8): mês inteiro = Festival da Primavera,
// uma semana = Semana Especial, toda sexta = SPO (sexta do produto e oferta)
// título do hero palavra por palavra, para a entrada em onda (o texto é o mesmo; * marca a palavra em âmbar)
const TITULO = "O Método *Referência no Brasil para Lojas MatCon".split(" ");
// palavras que não se separam da seguinte na quebra de linha ("no Brasil" anda junto)
const COLA = new Set(["no"]);
const GRUPOS = TITULO.reduce<number[][]>((gs, _p, i) => {
  const ult = gs[gs.length - 1];
  if (ult && COLA.has(TITULO[ult[ult.length - 1]].replace("*", ""))) ult.push(i);
  else gs.push([i]);
  return gs;
}, []);

// Calendário de exemplo: os mesmos dados da tela "Calendário de ações" do ObraLink Pro (Outubro, tema Primavera das Cores).
// O mês começa numa quinta; Feirão de Tintas de 8 a 10; toda sexta tem ação no Clube; dia 12 é feriado.
const VAZIOS = 4;
const DIAS = Array.from({ length: 31 }, (_, i) => i + 1);
const FEIRAO = [8, 9, 10];
const CLUBE = [2, 9, 16, 23, 30];
const tipoDia = (d: number) =>
  [FEIRAO.includes(d) ? "dia-feirao" : "", CLUBE.includes(d) ? "dia-clube" : "", d === 12 ? "dia-feriado" : ""].filter(Boolean).join(" ");

export default function Home() {
  const wa = linkWhatsapp();
  const ctaPrincipal = (
    <a className="botao botao-ambar" href={wa}>
      Quero o diagnóstico da minha loja <ArrowRight aria-hidden size={19} strokeWidth={2.4} />
    </a>
  );

  // atalhos do menu do celular: os mesmos rótulos do menu do topo
  const atalhos = [
    { href: "#metodo", rotulo: "Método" },
    ...(config.mostrarResultados ? [{ href: "#resultados", rotulo: "Resultados" }] : []),
    { href: "#como-funciona", rotulo: "Como funciona" },
  ];
  const rotuloCta = "Quero o diagnóstico da minha loja";

  return (
    <>
      <Revelador />
      <BarraFixa href="#diagnostico" atalhos={atalhos} hrefCta={wa} rotuloCta={rotuloCta} />

      {/* ficha: kit H · topo com produto vivo (pagina-foda, régua v2) */}
      <div className="escuro grade brilho">
        <header className="topo">
          <div className="wrap">
            <a className="marca" href="#" aria-label="ObraLink, início">
              <img src="/img/logo-obralink.webp" alt="ObraLink" width={166} height={36} />
            </a>
            <nav className="menu" aria-label="Seções">
              <a href="#metodo">Método</a>
              {config.mostrarResultados && <a href="#resultados">Resultados</a>}
              <a href="#como-funciona">Como funciona</a>
              <a className="menu-cta" href="#diagnostico">
                Diagnóstico
              </a>
            </nav>
            <MenuMovel atalhos={atalhos} hrefCta={wa} rotuloCta={rotuloCta} />
          </div>
        </header>

        <main>
          <section className="hero" aria-labelledby="titulo">
            <div className="wrap">
              <p className="hero-selo">Método ObraLink · marketing e comercial</p>
              <h1 id="titulo" aria-label={TITULO.join(" ").replace("*", "")}>
                {GRUPOS.map((g, gi) => (
                  <span key={gi} aria-hidden>
                    <span className="cola">
                      {g.map((i, k) => (
                        <Fragment key={i}>
                          <span className={TITULO[i].startsWith("*") ? "pal acento" : "pal"} style={{ "--i": i } as React.CSSProperties}>
                            {TITULO[i].replace("*", "")}
                          </span>
                          {k < g.length - 1 ? " " : ""}
                        </Fragment>
                      ))}
                    </span>
                    {gi < GRUPOS.length - 1 ? " " : ""}
                  </span>
                ))}
              </h1>
              <p className="lead">
                Não entregamos só tráfego ou branding. Entregamos venda real no balcão, movimento na loja física e crescimento sustentável do negócio.
              </p>
              <div className="acoes">
                {ctaPrincipal}
                <a className="botao botao-linha" href="#metodo">
                  Ver o método
                </a>
              </div>
              <p className="prova">
                {config.mostrarResultados && (
                  <a className="prova-case" href="#resultados">
                    Matheus Center: de R$ 120 mil para <b>R$ 255 mil</b> em 5 meses <ArrowRight aria-hidden size={15} strokeWidth={2.4} />
                  </a>
                )}
                <span>
                  <BadgeCheck aria-hidden size={17} strokeWidth={2.2} /> +50 projetos
                </span>
                <span>
                  <BadgeCheck aria-hidden size={17} strokeWidth={2.2} /> Método validado por grandes marcas do segmento
                </span>
              </p>
            </div>
            <div className="palco wrap">
              <div className="palco-selo">
                <Selo size={900} alvo={1} duracao={2600} aoVer={false} />
              </div>
              <TelaHero />
            </div>
          </section>

          {config.mostrarParceiros && (
            <section className="parceiros" aria-label="Parceiros">
              <div className="wrap">
                <p>Alguns de nossos parceiros</p>
              </div>
              <div className="parceiros-faixa">
                <div className="parceiros-trilho">
                  {[...PARCEIROS, ...PARCEIROS].map((p, i) => (
                    <img key={i} src={p.src} alt={i < PARCEIROS.length ? p.nome : ""} aria-hidden={i >= PARCEIROS.length} loading="lazy" style={{ "--alt": p.alt } as React.CSSProperties} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* ficha: dobra clara emoldurada · método */}
      <div className="moldura" id="metodo">
        <section className="folha" aria-labelledby="t-metodo">
          <div className="wrap">
            <div className="cabeca revela">
              <h2 id="t-metodo">
                Método <span className="acento">ObraLink</span>
              </h2>
              <p className="lead">Conectando a sua loja ao cliente certo todos os dias. Nosso método é composto por 4 pilares.</p>
            </div>
            <div className="revela">
              <Pilares />
            </div>
          </div>
        </section>
      </div>

      {/* ficha: dobra clara emoldurada · problema (venda passiva) */}
      <div className="moldura">
        <section className="folha" aria-labelledby="t-trava">
          <div className="wrap">
            <div className="cabeca revela">
              <h2 id="t-trava">
                Venda não é <span className="acento">atendimento passivo</span>.
              </h2>
              <p className="lead">A maioria dos vendedores espera.</p>
              <div className="ciclo" aria-label="Cliente chama, responde, manda preço, espera">
                <span className="ciclo-passo">Cliente chama</span>
                <ChevronRight className="ciclo-seta" aria-hidden size={18} />
                <span className="ciclo-passo">Responde</span>
                <ChevronRight className="ciclo-seta" aria-hidden size={18} />
                <span className="ciclo-passo">Manda preço</span>
                <ChevronRight className="ciclo-seta" aria-hidden size={18} />
                <span className="ciclo-passo ciclo-espera">
                  Espera
                  <i aria-hidden>
                    <b /> <b /> <b />
                  </i>
                </span>
              </div>
            </div>

            <p className="gargalos-titulo">O que a gente encontra nas lojas</p>
            <ul className="gargalos revela">
              {[
                "Sem script de venda e sem rotina comercial",
                "Sem calendário de ações, a loja roda sem previsibilidade comercial",
                "Falta de relacionamento com os profissionais",
                "Time comercial sem comissionamento",
              ].map((g) => (
                <li key={g}>
                  <span className="ico-x" aria-hidden>
                    <X size={16} strokeWidth={3} />
                  </span>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* ficha: dobra clara · engrenagem de vendas (bento) */}
      <div className="moldura">
        <section className="folha" aria-labelledby="t-engrenagem">
          <div className="wrap">
            <div className="cabeca revela">
              <h2 id="t-engrenagem">
                Sua loja passa a ter <span className="acento">organização comercial</span> de verdade.
              </h2>
              <p className="lead">Com equipe ativa, metas claras e rotina de vendas funcionando.</p>
            </div>
            <h3 className="so-leitor">Treinamento de vendas · Método Meta Batida</h3>
            {/* celular: a capa vira uma faixa acima do trilho (dentro dele sobraria um cartão quase vazio) */}
            <div className="capa-faixa revela">
              <img src="/img/capa-meta-batida.webp" alt="Capa do treinamento de vendas Método Meta Batida, da ObraLink" loading="lazy" width={1600} height={900} />
            </div>
            <div className="bento">
              <article className="bloco bloco-capa b-3 revela">
                <img src="/img/capa-meta-batida.webp" alt="Capa do treinamento de vendas Método Meta Batida, da ObraLink" loading="lazy" width={1600} height={900} />
              </article>
              <article className="bloco bloco-coluna b-3 revela">
                <h3>Script de vendas</h3>
                <p>Cada etapa da conversa com o cliente, do primeiro contato até o pós-venda.</p>
                <div className="bolha">
                  Olá <mark>[nome]</mark>! Aqui é <mark>[seu nome]</mark>, especialista em vendas da <mark>[nome da loja]</mark>. Vi que você se interessou pelo nosso{" "}
                  <mark>[nome do produto]</mark>.<small>mensagem inicial do script</small>
                </div>
                <p className="fonte">Os outros 40% das vendas estão nas 2ª, 3ª e 4ª tentativas.</p>
              </article>
              <article className="bloco bloco-coluna b-2 revela">
                <h3>Rotina do vendedor</h3>
                <ol className="agenda">
                  <li>
                    <time>08h00</time> Organização da manhã
                  </li>
                  <li>
                    <time>08h30</time> Follow-up
                  </li>
                  <li>
                    <time>10h00</time> Pós-venda
                  </li>
                  <li>
                    <time>13h30</time> Follow-up da tarde
                  </li>
                  <li>
                    <time>15h30</time> Prospecção ativa
                  </li>
                  <li>
                    <time>17h30</time> Fechamento do dia
                  </li>
                </ol>
                <p className="agenda-lei">O que tem horário acontece. O que não tem vira desculpa.</p>
              </article>
              <article className="bloco b-2 revela">
                <h3>Calendário de ações</h3>
                <p>Datas, feirões e ativações planejadas mês a mês.</p>
                <p className="cal-mes">
                  <b>Outubro</b> · tema do mês: Primavera das Cores
                </p>
                <div className="calendario" aria-label="Exemplo de calendário de outubro">
                  {["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => (
                    <b key={i}>{d}</b>
                  ))}
                  {Array.from({ length: VAZIOS }).map((_, i) => (
                    <span key={`v${i}`} className="dia-vazio" aria-hidden />
                  ))}
                  {DIAS.map((d) => (
                    <span key={d} className={tipoDia(d)}>
                      {d}
                    </span>
                  ))}
                </div>
                <ul className="legenda">
                  <li>
                    <i style={{ background: "var(--ambar)" }} />
                    Feirão de Tintas · 8 a 10/10
                  </li>
                  <li>
                    <i style={{ background: "var(--verde)" }} />
                    Ação no Clube · toda sexta
                  </li>
                  <li>
                    <i style={{ background: "rgba(6,48,9,.16)" }} />
                    Feriado
                  </li>
                </ul>
              </article>
              <article className="bloco bloco-foto b-2 revela">
                <img src="/img/foto-profissional.webp" alt="Vendedor cumprimentando um mestre de obras ao lado de paletes de material" loading="lazy" />
                <div className="bloco-txt">
                  <h3>Clube do Profissional</h3>
                  <p>Transformar pintores, pedreiros e construtores em parceiros estratégicos da loja, premiando quem mais compra, indica e movimenta o negócio.</p>
                </div>
              </article>
            </div>
            <div className="trilho-barra" aria-hidden>
              <i />
            </div>
            <div className="bento bento-fora">
              <article className="bloco b-6 bloco-crm revela">
                <div>
                  <span className="tag">ObraLink CRM</span>
                  <h3>Implementação do CRM</h3>
                  <p>CRM não é luxo, é ferramenta de lucro.</p>
                  <a className="link-seta" href="#crm">
                    Ver o ObraLink CRM <ArrowRight aria-hidden size={17} strokeWidth={2.4} />
                  </a>
                </div>
                <ol className="etapas-crm" aria-label="Etapas do funil no ObraLink CRM">
                  {["Entrada dos Leads", "Não Respondeu", "Em Atendimento", "Visita Agendada", "Orçamento Enviado", "Recuperação de Orçamento", "Venda"].map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ol>
              </article>
            </div>
          </div>
        </section>
      </div>

      {/* ficha: dobra escura · funil */}
      <section className="escuro grade secao" aria-labelledby="t-funil">
        <div className="wrap">
          <div className="cabeca revela">
            <h2 id="t-funil">
              Transformar anúncios em <span className="acento">orçamentos</span> todos os dias.
            </h2>
            <p className="lead">Gerando clientes no balcão e no WhatsApp com consistência e previsibilidade.</p>
          </div>
          <div className="revela">
            <Funil />
          </div>
          <div className="campanhas">
            <article className="campanha revela">
              <h3>Campanhas temporais</h3>
              <p>
                Datas sazonais e oportunidades do setor da construção, criando campanhas específicas para atrair novos clientes e gerar movimento imediato.
              </p>
              <ul className="chips chips-grade chips-colunas">
                <li>Verão e Inverno</li>
                <li>Black Friday</li>
                <li>Dia das Mães e dos Pais</li>
                <li>Feirões e campanhas temáticas</li>
              </ul>
            </article>
            <article className="campanha revela">
              <h3>Campanhas perpétuas</h3>
              <p>
                Uma estratégia contínua, voltada para gerar orçamentos e leads qualificados todos os meses, independente das datas sazonais.
              </p>
              <ul className="chips chips-grade">
                <li>Lista de ofertas mensais</li>
                <li>Vídeos institucionais</li>
                <li>Diferenciais da loja: estoque, frota, televendas</li>
              </ul>
            </article>
          </div>
          <p className="criativos">
            Todos os criativos são roteirizados pela equipe ObraLink, gravados de forma simples pelo cliente e editados por nós com <strong>padrão profissional</strong>.
          </p>
        </div>
      </section>

      {/* ficha: dobra escura · tour do ObraLink Pro + ObraLink CRM + gestão e educação */}
      <section className="escuro grade secao" aria-labelledby="t-gestao" id="sistema">
        <div className="wrap">
          <div className="cabeca revela">
            <h2 id="t-gestao">
              App <span className="acento">ObraLink Pro</span>
            </h2>
            <p className="lead">Sua loja no ritmo da meta, todo dia.</p>
          </div>
          <div className="revela">
            <TourPro />
          </div>

          {/* ObraLink CRM · animação feita no Figma e exportada em vídeo */}
          <div className="cabeca revela" id="crm" style={{ marginTop: "var(--bloco)" }}>
            <h2 id="t-crm">
              Controle suas vendas com o <span className="acento">CRM</span>.
            </h2>
            <p className="lead">ObraLink CRM: o CRM próprio da ObraLink para lojas de material de construção.</p>
          </div>
          <div className="revela">
            <CrmDemo />
          </div>
          <div className="crm-args revela">
            <div className="crm-args-topo">
              <h3>Com CRM você consegue:</h3>
              <ul className="recursos" aria-label="Recursos do ObraLink CRM">
                {["Automações com IA", "Multiatendimento", "Agente de IA 24h", "WhatsApp e Instagram em uma tela", "Follow-ups programados"].map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
            <ul className="crm-ganhos">
              {["Saber quem comprou, quando e o quê", "Reativar sua base de clientes", "Segmentar ofertas com inteligência", "Cobrar o time por resultado real", "Separar construtores dos clientes finais", "Acompanhar as etapas do funil"].map((i) => (
                <li key={i}>
                  <span className="ico-ok" aria-hidden>
                    <Check size={15} strokeWidth={3} />
                  </span>
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <Ecossistema />
          {/* cartões de gestão e educação: saíram a pedido do Gabriel (16/12), que pôs o Ecossistema no lugar; ligam de volta em lib/config.ts */}
          {config.mostrarGestao && (
            <>
            <p className="lead" style={{ textAlign: "center", maxWidth: "62ch", margin: "clamp(56px, 8vw, 88px) auto clamp(32px, 5vw, 48px)" }}>
              Um consultor da ObraLink realiza reuniões mensais para acompanhamento das estratégias e entrega de planejamentos para o mês seguinte.
            </p>
            <div className="gestao">
              <article className="card-escuro revela">
                <h3>Sistema ObraLink</h3>
                <p>Monitoramento do desempenho da sua loja e das campanhas de tráfego.</p>
                <ul className="lista-ok">
                  {["Sistema ObraLink de gestão e acompanhamento", "Suporte no grupo do WhatsApp", "Check-in analítico semanal", "Reunião mensal de resultados", "Planejamento estratégico mensal"].map((i) => (
                    <li key={i}>
                      <span className="ico-ok" aria-hidden>
                        <Check size={15} strokeWidth={3} />
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="card-escuro revela">
                <h3>ObraLink Academy</h3>
                <p>Curso de formação profissional voltado para lojas de materiais de construção, para capacitar equipes com conhecimento prático e aplicável no dia a dia da operação.</p>
                <div className="modulos">
                  {["Método Meta Batida", "Clube do Profissional", "Controle suas vendas com o CRM", "Manual de stories"].map((m) => (
                    <div className="modulo" key={m}>
                      <small>Módulo</small>
                      {m}
                    </div>
                  ))}
                </div>
              </article>
              <article className="card-escuro gestao-larga revela">
                <h3>Acompanhamento anual de ações</h3>
                <p>Masterclass mensal ao vivo em grupo e, até o dia 25 de cada mês, arquivos editáveis no Canva para você trocar a logo e programar no seu Instagram.</p>
                <div className="ano" aria-hidden>
                  {["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"].map((m) => (
                    <span key={m}>{m}</span>
                  ))}
                </div>
              </article>
            </div>
            </>
          )}
        </div>
      </section>

      {config.mostrarResultados && (
        <section className="escuro grade secao" id="resultados" aria-labelledby="t-resultados">
          <div className="wrap">
            <div className="cabeca revela">
              <h2 id="t-resultados">Alguns resultados</h2>
            </div>
            <div className="case">
              <div className="case-midia revela">
                <CaseCarrossel />
              </div>
              <div className="case-lado">
                <div className="case-txt revela">
                  <span className="tag">Case · Matheus Center</span>
                  <h3>
                    De R$ 120 mil para <span className="acento">R$ 255 mil</span> de faturamento em 5 meses.
                  </h3>
                  <p>
                    Em uma cidade com menos de 10 mil habitantes no interior do Maranhão. Organizamos o comercial, treinamos o time, estruturamos campanhas e ações estratégicas e acompanhamos a operação de perto, toda semana.
                  </p>
                </div>
                <span className="tag tag-linha case-outros">Outros clientes</span>
                <div className="resultados">
                  <div className="resultado">
                    <div className="resultado-num">
                      <Conta para={110} prefixo="R$ " sufixo=" mil" />
                      <small className="resultado-base">em 2 dias normais de acabamento, uns R$ 30 mil</small>
                    </div>
                    <p className="resultado-txt">
                      <b>Ação Ponta de Estoque de Pisos</b>
                      <span>de vendas em apenas 2 dias, e desocupou o espaço de estoque da loja</span>
                    </p>
                  </div>
                  <div className="resultado">
                    <div className="resultado-num">
                      <Conta para={232633.18} prefixo="R$ " casas={2} />
                    </div>
                    <p className="resultado-txt">
                      <b>Ação de Aniversário da Loja</b>
                      <span>em apenas 3 dias de campanha</span>
                    </p>
                  </div>
                  <div className="resultado">
                    <div className="resultado-num">
                      <Conta para={60} prefixo="R$ " sufixo=" mil" />
                    </div>
                    <p className="resultado-txt">
                      <b>Ação Feirão</b>
                      <span>em apenas 2 dias de campanha</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ficha: dobra clara · diagnóstico interativo */}
      <div className="moldura" id="diagnostico">
        <section className="folha" aria-labelledby="t-diag">
          <div className="wrap">
            <div className="cabeca revela">
              <h2 id="t-diag">
                Como está a <span className="acento">sua loja</span>?
              </h2>
              <p className="lead">Arraste até o número da sua loja e veja em que faixa cada indicador está.</p>
            </div>
            <div className="revela">
              <Diagnostico />
            </div>
          </div>
        </section>
      </div>

      {/* ficha: dobra clara · como funciona o diagnóstico completo */}
      <div className="moldura" id="como-funciona">
        <section className="folha" aria-labelledby="t-comeca">
          <div className="wrap">
            <div className="cabeca revela">
              <h2 id="t-comeca">
                Como funciona nosso <span className="acento">diagnóstico completo</span>.
              </h2>
            </div>
            <ol className="passos">
              <li className="passo revela">
                <div>
                  <h3>Agendamento da reunião de diagnóstico</h3>
                  <p>Você chama a ObraLink no WhatsApp e a gente marca o melhor dia e horário para a reunião.</p>
                </div>
              </li>
              <li className="passo revela">
                <div>
                  <h3>Diagnóstico Comercial</h3>
                  <p>
                    É aqui que a ObraLink entende de verdade como sua loja funciona: faturamento, metas, equipe, mix de produtos, histórico comercial e onde estão os gargalos.
                  </p>
                </div>
              </li>
              <li className="passo revela">
                <div>
                  <h3>Apresentação do Método ObraLink</h3>
                  <p>Com o diagnóstico em mãos, apresentamos o Método ObraLink e como ele se aplica à sua loja.</p>
                </div>
              </li>
            </ol>
            <div className="em-maos">
              <p>Para o diagnóstico, tenha em mãos:</p>
              <ul>
                <li>Relatório Financeiro</li>
                <li>Relatório de Vendas</li>
                <li>Números da Loja</li>
                <li>Seu Maior Desafio Hoje</li>
              </ul>
            </div>
            <div className="acoes" style={{ marginTop: 36 }}>
              <a className="botao botao-verde" href={wa}>
                Quero o diagnóstico da minha loja <ArrowRight aria-hidden size={19} strokeWidth={2.4} />
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ficha: fecho · pra quem é o método, com o selo em 100% */}
      <section className="escuro fecho" aria-labelledby="t-fecho">
        <div className="fecho-selo">
          <Selo size={1000} alvo={1} duracao={2200} />
        </div>
        <div className="wrap">
          <div className="cabeca revela">
            <h2 id="t-fecho">
              Pra quem é o <span className="acento">Método ObraLink</span>
            </h2>
            <p className="lead">Para lojas de material de construção, tintas e acabamentos.</p>
          </div>
          <div className="pra-quem">
            <article className="card-escuro revela">
              <span className="pra-quem-ico" aria-hidden>
                <TrendingUp size={22} strokeWidth={2.4} />
              </span>
              <h3>Lojas que querem faturar mais.</h3>
              <p>WhatsApp lotado, mas sem venda fechada? Vendedor que só responde, mas não conduz?</p>
            </article>
            <article className="card-escuro revela">
              <span className="pra-quem-ico" aria-hidden>
                <PiggyBank size={22} strokeWidth={2.4} />
              </span>
              <h3>Lojas que faturam muito, mas não veem lucro no fim do mês.</h3>
              <p>Loja cheia, mas caixa vazio? Aumentar faturamento não é só vender mais. É vender melhor.</p>
            </article>
          </div>
          <div className="acoes">{ctaPrincipal}</div>
        </div>
      </section>

      {/* ficha: dobra escura · faq (quem conduz desligado em lib/config.ts) */}
      <section className="escuro grade secao" aria-label="Perguntas frequentes">
        <div className="wrap">
          {config.mostrarQuemConduz && (
            <div className="lider revela">
              <div className="lider-foto">
                <div className="lider-selo">
                  <Selo size={600} alvo={1} duracao={2000} />
                </div>
                <img src="/img/gabriel.webp" alt="Gabriel Zimmer, Diretor de Entrega da ObraLink" loading="lazy" width={1100} height={1467} />
              </div>
              <div>
                <h2>Gabriel Zimmer</h2>
                <p className="lider-cargo">Diretor de Entrega · ObraLink</p>
                <p className="lead">Líder de execução estratégica e entrega de resultado.</p>
              </div>
            </div>
          )}

          <div className="cabeca revela" style={{ marginTop: config.mostrarQuemConduz ? "clamp(96px, 13vw, 150px)" : 0 }}>
            <h2>Perguntas frequentes</h2>
          </div>
          <div className="faq revela">
            {[
              ["Atende loja de tintas e de acabamentos?", "Sim. A ObraLink é uma aceleradora comercial e de marketing especializada em lojas de material de construção, tintas e acabamentos."],
              ["Preciso gravar vídeos?", "Sim, de forma simples. Todos os criativos são roteirizados pela equipe ObraLink, gravados pelo cliente e editados por nós com padrão profissional."],
              ["O que a minha loja precisa fazer?", "Executar 100% do que foi planejado, atualizar o sistema ObraLink Pro diariamente, gravar os vídeos no prazo e participar dos encontros. O resultado é 50% nosso e 50% seu."],
              ["Como é o acompanhamento?", "Check-in analítico semanal, reunião mensal de resultados, planejamento estratégico mensal e suporte no grupo do WhatsApp."],
              ...(config.mostrarPreco ? [["Quanto custa?", "O ObraLink Pro custa R$ 2.997,00 por mês."]] : []),
            ].map(([q, r]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus aria-hidden size={22} strokeWidth={2.4} />
                </summary>
                <p>{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="rodape">
        <div className="wrap">
          <img src="/img/logo-obralink.webp" alt="ObraLink" width={138} height={30} loading="lazy" />
          <nav aria-label="Rodapé">
            <a href="#metodo">Método</a>
            <a href="#diagnostico">Diagnóstico</a>
            <a href="#como-funciona">Como funciona</a>
            {config.instagram && <a href={config.instagram}>Instagram</a>}
            {config.whatsapp && <a href={wa}>WhatsApp</a>}
          </nav>
        </div>
      </footer>
    </>
  );
}
