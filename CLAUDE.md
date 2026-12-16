# Site ObraLink · como mexer

Site institucional da ObraLink, uma página só. Objetivo: a loja pedir o Diagnóstico Comercial pelo WhatsApp.

## Onde mora cada coisa
- `app/page.tsx`: todas as seções, na ordem (topo, parceiros, venda passiva + método, funil, engrenagem, gestão, resultados, diagnóstico, 50/50, como começa, quem conduz + FAQ, fecho, rodapé).
- `app/globals.css`: o visual inteiro (tokens no `:root`). Verde #063009, âmbar #FCBD18, Sora.
- `lib/config.ts`: WhatsApp, Instagram, razão social, CNPJ e as **travas** (parceiros, resultados, preço, quem conduz). Bloco desligado não vai para o HTML.
- `lib/indicadores.ts`: faixas do diagnóstico, copiadas da "ObraLink Diagnóstico INDICADORES.pdf".
- `components/`: `Selo` (o selo de aceleração em 24 barras, assinatura do site), `PainelVivo` (painel ilustrativo do Sistema ObraLink), `Pilares`, `Funil`, `Diagnostico`, `Conta`, `Revelador`.
- `public/img/`: fotos, logo e logos dos parceiros (em branco). `public/img/pro/`: telas exportadas do Figma "ObraLink Pro — Redesign" (arquivo aNfQZzlqCwmp5e9AVE7pOV), usadas em `TelaHero` (topo) e `TourPro` (seção do sistema). Para atualizar, exporte o frame de novo e substitua o .webp com o mesmo nome.
- Copy e fonte de cada frase: `../COPY-RASCUNHO.md`.

## O que nunca trocar
- O selo como assinatura: ele enche até 100% no topo e fecha a página.
- Ritmo de fundo: escuro com grade → folha clara (planta da obra) emoldurada → escuro.
- Nada de rótulo pequeno acima de título, texto em degradê ou botão fixo.
- Copy só muda com o ok do dono (e com a fonte anotada no COPY-RASCUNHO).

## Rodar e publicar
- Local: `npm run dev -- -p 3210`.
- Versão final: `npm run build` gera a pasta `out/` (site estático, sobe em qualquer hospedagem; Cloudflare Pages recomendado). Publicar só com o ok do dono.
- Hostinger (app Node.js ligado ao GitHub `obralinkaceleradora-blip/obralinksite`): o build precisa ser `next build --webpack`. O servidor de build deles não roda o Turbopack do Next 16.3.3+ (glibc antiga). Lá o site roda em modo servidor; a Hostinger troca o `output: "export"` por `standalone` sozinha, então a pasta de saída no painel fica `.next`. O config do Next tem que ser `next.config.mjs` (JavaScript puro): com `next.config.ts` o build deles quebra em "Failed to load next.config.ts", porque o compilador em wasm não resolve o import que a Hostinger gera.
