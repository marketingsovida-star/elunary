# Elunary

Site da marca Elunary, desenvolvido para a conta GitHub `marketingsovida-star` (marketing.sovida). React 19, TypeScript e Vite. A adaptação atual segue as proporções e a estrutura comercial da Viva One, com identidade do MIV Elunary e abertura aprovada pelo usuário.

Domínio de produção: [elunary.com.br](https://elunary.com.br/), com DNS na Cloudflare, certificado aprovado e Enforce HTTPS ativo no GitHub Pages.

![Prévia da página inicial](docs/preview-desktop.webp)

## Desenvolvimento

Requer Node.js 22.18+ ou 24+.

```sh
npm ci
npm run dev
```

Prévia local: http://127.0.0.1:5186.

```sh
npm test
npm run build
npm run preview
```

O build confere os tipos, compila o site e pré-renderiza as quatro páginas de conteúdo e a página técnica 404. As rotas têm arquivos `.html` e diretórios com `index.html` para compatibilidade com URLs limpas. Conteúdo e metadados das páginas ficam disponíveis antes do JavaScript carregar. As fontes e imagens são locais, sem dependência de URLs temporárias do Drive.

Sete testes cobrem as ofertas e o cliente do SAC. A verificação no navegador confere nove combinações, bloqueio de compra sem preço/checkout, menu móvel, galerias, composição em modal e SAC com respostas simuladas. Conferidas larguras de 320, 390, 768, 1024 e 1440 px, sem overflow horizontal, imagens quebradas ou erros de execução e hidratação. O GitHub Actions repete testes e build a cada alteração.

## Páginas

- `/`: banner aprovado, duas apresentações de produto com cinco cartões de ingredientes cada, oferta do Kit Dia & Noite com galeria para 1/3/5 kits, benefícios e perguntas frequentes.
- `/vital-rise` e `/night-glow`: galeria com 1/3/5 unidades e imagem de contexto, ofertas, abas de garantia/pagamento/entrega, composição em modal e modo de uso.
- `/sac`: formulário de atendimento conectado à central, com anexos, canal de retorno e protocolo. Informações sobre o uso dos dados ficam em `/sac#privacidade`.

O kit é vendido apenas na seção `/#rituais`. Os antigos endereços `/kit-dia-e-noite`, `/loja` e `/privacidade` redirecionam para as seções correspondentes, sem criar outras páginas.

## Atendimento

O formulário usa o mesmo serviço central de Ossentis e Duet. A marca `elunary` está ativa no cadastro `sac_marcas`, com o encaminhamento da equipe já usado nas outras marcas. O navegador envia `FormData` à função pública `sac`, que registra o chamado, armazena anexos e notifica a equipe. Nenhuma chave administrativa fica no frontend.

Até cinco fotos, vídeos ou PDFs de 10 MB cada. Telefone é necessário quando o retorno escolhido é WhatsApp ou ligação. A confirmação só aparece após resposta positiva do serviço; falhas preservam os campos preenchidos. Detalhes em `src/sac-client.ts` e `src/support-page.tsx`.

Verificadas a configuração da marca, a resposta CORS e a rejeição de uma solicitação incompleta no serviço real. Sucesso, erro, anexos e protocolo foram exercitados com respostas interceptadas no navegador e testes unitários. Nenhum chamado válido ou e-mail de teste foi enviado à equipe.

## Preços e checkouts

As nove ofertas ficam centralizadas em `src/commerce.ts`:

| Produto         | Quantidades      | Conteúdo                               |
| --------------- | ---------------- | -------------------------------------- |
| Vital Rise      | 1, 3, 5 unidades | 1, 3, 5 potes                          |
| Night Glow      | 1, 3, 5 unidades | 1, 3, 5 potes                          |
| Kit Dia & Noite | 1, 3, 5 kits     | 2, 6, 10 potes, metade de cada produto |

Cada unidade rende 30 doses. Nos kits, a quantidade de doses apresentada vale para cada produto.

Todos os preços e checkouts começam como `null`. O botão só vira um link de compra quando a oferta tem um preço total válido em centavos e uma URL HTTPS válida. Exemplo de estrutura, a preencher com dados reais aprovados:

```ts
1: { priceInCents: null, checkoutUrl: null }
```

Não há preços, descontos, avaliações ou depoimentos fictícios. Em 8 de dezembro de 2026, o usuário confirmou as mesmas condições da Viva One: garantia de 7 dias após o recebimento, frete grátis nas opções de 3 e 5 unidades ou kits, entrega nacional e parcelamento em até 12x. Essas condições aparecem nas ofertas, abas e dúvidas; preços e checkouts continuam pendentes.

## Identidade e conteúdo

- Marfim `#F3EEE6`, musgo `#2B4034`, oliva clara `#B4B993`, oliva `#858B5B`, terracota `#B46F54` e café `#403A33`.
- Libre Caslon Display para expressão; Source Sans 3 (400 e 600) para informação.
- Logotipos SVG oficiais em `public/brand/`.
- Fontes WOFF2 e suas licenças OFL em `public/fonts/`.
- Mockups oficiais com selos e cenas do kit e produtos em `public/images/`, otimizados para WebP.
- Campanha botânica coordenada, seis fotografias reais de ingredientes e curvas dos rótulos. Entrada única da abertura, resposta ao ponteiro e uma revelação fotográfica discreta na oferta; movimento reduzido respeitado.
- Kit apenas na homepage, sem carrinho ou botão de sacola. Cabeçalho no fluxo da página, com os links Vital Rise, Night Glow, Dúvidas e Atendimento.
- Adaptação Viva One em `src/ritual-experience.tsx` e `src/ritual-layout.css`. Direção, condições comerciais e verificação em `docs/redesenho-vivaone.md`; imagens de campanha e seus prompts registrados em `docs/campanha-vivaone-assets.json`. As duas apresentações dos produtos receberam fotos ambientadas, nomes em destaque e ingredientes compactos; detalhes e prompts adicionais em `docs/apresentacao-produtos.md`. Imagens em WebP com versões responsivas e miniaturas locais.
- Direção visual, origem das imagens e prompts em `docs/redesenho.md`.
- Campanha com mockups finais, refinamento visual e prompts novos em `docs/campanha-final.md`; estilos em `src/campaign.css`.
- Organização das seções em `docs/layout-editorial.md`: dupla de produtos e ingredientes em uma seção compartilhada. A direção de arte posterior descrita abaixo substitui a abertura lateral dessa versão.
- Direção de arte em `docs/campanha-botanica.md`: ambientações construídas com os mockups oficiais, com luz, materiais e paleta consistentes. A abertura foi depois substituída pela foto fornecida pelo usuário, conforme `docs/banner-primeira-tela.md`; componente em `src/banner.tsx`, estilos em `src/atelier.css`. A imagem original de cada embalagem permanece na segunda foto da galeria. Prompts, origem dos arquivos e limites da validação estão nos documentos. `docs/composicao-miv.md`, `docs/fotografia-natural.md` e `docs/jardim-de-luz.md` registram propostas anteriores.
- Composições e preparações dos rótulos estão em `src/data.ts`.
- Ver `docs/referencias.md` para a origem e as pendências de conteúdo.

## Publicação

O diretório de publicação é `dist/`, gerado por `npm run build`. Há configuração de rotas para Netlify (`public/_redirects`) e Vercel (`vercel.json`). As páginas também são pré-renderizadas em diretórios próprios para hospedagem estática. Este repositório não ativa serviços pagos, checkout ou publicação de domínio automaticamente.

O workflow `.github/workflows/pages.yml` publica no GitHub Pages após alterações na `main`. Ele usa `VITE_BASE_PATH=/` para servir recursos, links e rotas na raiz de `elunary.com.br`, cadastrado em Settings → Pages → Custom domain. O build local usa a mesma raiz. O DNS fica na Cloudflare: quatro registros A em `@` para os IPs do GitHub Pages e um CNAME em `www` para `marketingsovida-star.github.io`, inicialmente como DNS only. Após a validação DNS e a emissão do certificado, habilitar Enforce HTTPS no GitHub Pages.

Antes do lançamento comercial: confirmar a versão final dos rótulos e cadastrar preços e checkouts com as condições comerciais já aprovadas pelo usuário. Os mockups foram substituídos pelos arquivos com selos enviados pelo usuário, e o preparo e as composições foram atualizados com as informações de 7 de dezembro de 2026.
