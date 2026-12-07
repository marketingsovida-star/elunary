# Redesenho visual da Elunary

Registro da direção e das imagens de 2 de dezembro. A campanha com os mockups oficiais e o refinamento de 7 de dezembro está em [campanha-final.md](campanha-final.md) e substitui as imagens provisórias dos produtos descritas abaixo.

## Direção

O site traduz a delicadeza, a luz e a presença botânica do MIV. A referência da Aora está na riqueza fotográfica e na clareza dos ingredientes; da Galli, nas transições de cenas e microinterações; da Youra, na combinação entre imagens, cor e movimento. A identidade gráfica, a tipografia, os elementos vegetais e a composição são próprios da Elunary.

Paleta: marfim `#F3EEE6`, musgo `#2B4034`, oliva clara `#B4B993`, oliva `#858B5B`, terracota `#B46F54` e café `#403A33`. Tonalidades claras vêm da combinação dessas cores com a base marfim. Libre Caslon Display nos títulos; Source Sans 3 na leitura e navegação.

Abertura com fotografia botânica contínua e seleção manual de cenas; períodos do dia com enquadramentos curvos e fotografias dos ativos; kit integrado à homepage. Hierarquia de produto, frase e descrição breve para evitar blocos de texto repetitivos. Curvas e ramos conduzem a leitura. Transições de cenas e resposta a hover, foco e deslocamento das galerias. `prefers-reduced-motion` interrompe as animações.

São quatro páginas: homepage, Vital Rise, Night Glow e SAC. O kit tem ofertas somente na homepage; dois botões encaminham para adquirir somente Night Glow ou Vital Rise. Os endereços antigos são redirecionados. Não existe carrinho ou botão de sacola.

O cabeçalho tem 64 px no desktop e 60 px no celular, sem faixa superior. O CTA é “Adquirir Kit”. Não há setas nos links e botões. A seção separada de essência foi retirada; a apresentação breve da identidade foi incorporada à seção do jardim, preservando foto, organização e dimensões.

Os cartões dos ingredientes não exibem dosagens. “Ver composição completa” abre um diálogo com a fórmula e o modo de uso, sem mudar a URL. O diálogo fecha com Esc, botão ou clique fora, preserva o foco e tem rolagem própria.

O SAC usa o mesmo serviço central de atendimento dos outros sites, com a paleta e tipografia Elunary. Chamadas de atendimento aparecem na homepage e nas páginas dos dois produtos.

## Imagens novas

Produzidas com a ferramenta integrada ImageGen, convertidas para WebP e salvas no próprio projeto. São imagens conceituais ilustrativas; os mockups finais continuam pendentes. Na nova imagem do kit, o peso de Vital Rise corresponde aos 90 g do rótulo atual.

- `public/images/hero-garden-v2.webp`: cenário da abertura e do kit, usando o mockup oficial como referência.
- `public/images/ingredient-curcuma.webp`: cúrcuma, representação da curcumina.
- `public/images/ingredient-melissa.webp`: melissa.
- `public/images/ingredient-passiflora.webp`: passiflora.
- `public/images/ingredient-green-coffee.webp`: café verde.
- `public/images/ingredient-mag-treo.webp` e `ingredient-l-theanine.webp`: fotografias ilustrativas de ativos já utilizadas no projeto Aora do usuário, reaproveitadas sem elementos de marca.

## Prompts finais

### hero-jardim-v2

Edit the reference into a premium brand website hero photograph for Elunary, landscape 1792x1024. Use the attached Elunary kit photograph as the exact product reference: retain the two real white jars, their sprout logo, ELUNARY lettering, flowing botanical label graphics, and product names Night Glow and Vital Rise. Correct only the small weight line of Vital Rise to '90 g · 30 doses'; Night Glow remains '150 g · 30 doses'. Compose a delicate sunlit indoor botanical garden scene, leafy shadows gently cast on warm ivory plaster (#F3EEE6), a curved travertine pedestal. The two jars together are on the RIGHT HALF and occupy 40 percent of the overall width, fully visible with natural photographic proportions. LEFT 48 percent has generous CLEAN softly illuminated ivory negative space for website text; no text or logos floating on the background. Fresh olive branches frame upper right and lower right, a few very subtle out of focus leaves at far left edge. Palette ivory, moss green #2B4034, pale olive #B4B993, muted warm highlights, no bright orange backdrop. Airy, feminine, poetic, alive, natural, very high-end editorial botanical beauty campaign, fine real textures, soft daylight, realistic photography. NO webpage/UI, NO additional text, NO invented badges, no symmetry, no hard split in the scene. Keep reference product label design faithful.

### curcuma

Use case photorealistic-natural. Asset: portrait 4:5 editorial botanical ingredient photograph for a delicate premium natural wellness brand Elunary. Close still life of fresh turmeric roots, one root cut to show rich golden orange interior, two elegant fresh green turmeric leaves, a small organic smear of fine turmeric powder on a warm ivory stone surface. Macro detail, natural soft morning window light and subtle botanical shadow, calm organic composition, generous breathing space, tactile texture. Palette warm ivory #F3EEE6, olive green #858B5B and natural golden turmeric. Sophisticated real photography, not a 3D render. No jars, no bottles, no words, no logos, no text overlay, no frame.

### melissa

Use case photorealistic-natural. Asset: portrait 4:5 editorial botanical ingredient photograph for a delicate premium natural wellness brand Elunary. A few freshly picked Melissa officinalis (lemon balm) stems with botanically accurate soft vivid moss green opposite ovate serrated and veined leaves, arranged diagonally on a warm ivory subtly textured stone surface. Close macro lens, very soft side daylight, intimate airy botanical elegance, gentle realistic shadow. Accent colors sage and olive green, warm ivory #F3EEE6. Refined organic still life, authentic plant photography, NOT mint or artificial generic leaves, no mint flowers, not an illustration. No text, no logo, no packaging, no frame.

### passiflora

Use case photorealistic-natural. Asset: portrait 4:5 editorial botanical ingredient photograph for a delicate premium natural wellness brand Elunary. Close still life of ONE botanically accurate passionflower Passiflora incarnata attached to a curling delicate vine and two lobed moss green leaves. Detailed ivory white petals with a graceful violet filament corona and distinct central reproductive structures. Vine loosely curves across a warm ivory textured stone surface, a delicate shadow beneath. Soft dreamy natural afternoon light, airy, feminine, intimate, photorealistic botanical editorial luxury beauty photography. Ivory #F3EEE6 background, olive foliage, naturally soft lilac only on flower. No text, no logo, no jars, no pills, no frame, not a painting.

### green-coffee

Portrait 4:5 photorealistic botanical ingredient still life for Elunary, a delicate premium natural wellness brand. Fresh unroasted green arabica coffee beans, a few on a shallow small ivory ceramic dish and scattered naturally on warm ivory limestone #F3EEE6, with one short coffee branch showing two glossy deep moss-green leaves and several green coffee cherries, no red cherries. Close macro lens, soft warm morning sunlight, delicate leaf shadows, restrained composition, organic and tactile, fine material details. A fresh living botanical feeling, bright and airy. Match a premium editorial series of turmeric roots, Melissa officinalis leaves and passionflowers on ivory stone. No text, no labels, no packaging, no frame, no watermarks, not a 3D render.

## Validação

Build de produção e sete testes passaram. Verificação no navegador: galerias com botões e teclado; nove ofertas; kit exclusivo na homepage e redirecionamentos; menu móvel; modais de composição com gerenciamento de foco; quatro páginas nas larguras de 320, 390, 768, 1024 e 1440 px. A seção do jardim manteve exatamente as dimensões anteriores em sete larguras entre 320 e 1440 px. Sem imagens quebradas, overflow horizontal, erros de execução ou de hidratação.

SAC verificado com validação, máscaras, anexos, remoção, limite de arquivos, dados preservados em erro e confirmação com protocolo após resposta positiva simulada. O serviço real respondeu ao preflight e rejeitou corretamente uma solicitação incompleta. Nenhum chamado válido de teste foi enviado à central.
