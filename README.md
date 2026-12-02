# Elunary

Site da marca Elunary, desenvolvido para a conta GitHub `marketingsovida-star` (marketing.sovida). React 19, TypeScript e Vite. A organização dos rituais e ofertas parte dos sites Aora e Duet; a identidade é a do MIV Elunary.

Site: [marketingsovida-star.github.io/elunary](https://marketingsovida-star.github.io/elunary/).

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

O build confere os tipos, compila o site e pré-renderiza sete páginas HTML, incluindo a página 404. As rotas têm arquivos `.html` e diretórios com `index.html` para compatibilidade com URLs limpas. Conteúdo e metadados das páginas ficam disponíveis antes do JavaScript carregar. As fontes e imagens são locais, sem dependência de URLs temporárias do Drive.

Build e três testes de lógica comercial passaram. Verificação de navegador em produção: nove combinações, compra bloqueada sem preço/checkout, menu móvel e Escape, galeria, composições, FAQ e abas com teclado. Conferidas larguras de 320, 390, 768, 1024 e 1440 px, sem overflow horizontal e sem erros de execução ou hidratação. O GitHub Actions repete testes e build a cada alteração.

## Páginas

- `/`: apresentação da marca, produtos, essência, escolha dos rituais e perguntas frequentes.
- `/vital-rise` e `/night-glow`: informações do produto, composição, modo de uso e ofertas.
- `/#rituais`: oferta do Kit Dia & Noite integrada à homepage; `/kit-dia-e-noite` redireciona para essa seção.
- `/loja`: seletor dos dois produtos avulsos e suas quantidades.
- `/sac`: informações dos rótulos e produção.
- `/privacidade`: tratamento de dados da versão atual, sem formulários ou rastreamento.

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

Não há preços, descontos, avaliações, frete, garantias ou depoimentos fictícios. Não há formulário que simule salvar contatos.

## Identidade e conteúdo

- Marfim `#F3EEE6`, musgo `#2B4034`, oliva clara `#B4B993`, oliva `#858B5B`, terracota `#B46F54` e café `#403A33`.
- Libre Caslon Display para expressão; Source Sans 3 (400 e 600) para informação.
- Logotipos SVG oficiais em `public/brand/`.
- Fontes WOFF2 e suas licenças OFL em `public/fonts/`.
- Fotografias conceituais do kit, produtos e marca em `public/images/`, otimizadas para WebP.
- Novo cenário botânico, seis imagens de ingredientes, formas orgânicas, seleção de cenas e movimento com redução opcional.
- Kit apenas na homepage, sem carrinho ou botão de sacola.
- Direção visual, origem das imagens e prompts em `docs/redesenho.md`.
- Composições e preparações dos rótulos estão em `src/data.ts`.
- Ver `docs/referencias.md` para a origem e as pendências de conteúdo.

## Publicação

O diretório de publicação é `dist/`, gerado por `npm run build`. Há configuração de rotas para Netlify (`public/_redirects`) e Vercel (`vercel.json`). As páginas também são pré-renderizadas em diretórios próprios para hospedagem estática. Este repositório não ativa serviços pagos, checkout ou publicação de domínio automaticamente.

O workflow `.github/workflows/pages.yml` publica no GitHub Pages após alterações na `main`. Ele usa `VITE_BASE_PATH=/elunary/` para ajustar recursos, links e rotas ao subdiretório do projeto. Sem essa variável, o desenvolvimento e os builds para domínio próprio continuam na raiz. Para conferir o build do Pages localmente, defina essa variável ao executar `npm run build` e `npm run preview` e abra `/elunary/`.

Antes do lançamento comercial: trocar os mockups, confirmar a versão final dos rótulos, cadastrar preços e checkouts, informar os canais oficiais de atendimento e configurar domínio/metadados absolutos e a política correspondente aos serviços efetivamente usados.
