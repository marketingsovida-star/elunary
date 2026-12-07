# Recomposição do layout — 7 de dezembro

O agrupamento dos produtos e as abas de ingredientes deste registro foram mantidos. A direção de arte posterior está em [jardim-de-luz.md](jardim-de-luz.md), com banner imersivo, novas imagens e o tema do jardim entre o amanhecer e a lua.

Problema observado: fotografias em arco e seções grandes se repetiam, com muitos títulos e áreas intermediárias que separavam informação e produto. A revisão muda a estrutura da homepage, mantendo os arquivos de produto, a paleta, as fontes e o conteúdo aprovado.

Paleta: marfim #F3EEE6, musgo #2B4034, oliva clara #B4B993, oliva #858B5B, terracota #B46F54, café #403A33. Libre Caslon Display nos títulos; Source Sans 3 nas informações. A terracota é um acento discreto ligado aos selos das embalagens.

```
Cabeçalho compacto
Texto da marca | fotografia em uma forma de folha
Vital Rise    | Night Glow  (duas apresentações juntas)
Ingredientes com alternância entre as duas fórmulas
Mockups do kit | escolha de 1, 3 ou 5 kits
Jardim e identidade (imagem e proporções preservadas)
Dúvidas / SAC / rodapé
```

Textos alinhados à esquerda, com os dois produtos no mesmo campo de visão no desktop. A fotografia ocupa a abertura, sem letras sobrepostas à imagem. A forma orgânica fica concentrada no banner; os produtos usam enquadramentos mais simples. A organização dos três ingredientes e o pop-up de composição são preservados em uma seção com abas, para evitar repetir dois blocos completos. No celular, os produtos ficam em sequência e a galeria de ingredientes mantém navegação por toque e botões de texto.

Princípios: menos seções de introdução, menos molduras concorrentes, informações de sabor e preparo junto do produto, hierarquia tipográfica com proporções menores. Sem setas, sacola ou novas páginas. Fórmulas, checkout pendente, SAC e domínio permanecem como configurados.

## Verificação

Build e sete testes existentes passaram. As quatro páginas foram conferidas em 320, 390, 768, 1024, 1440 e 1920 px sem overflow horizontal ou erros JavaScript. Abas de ingredientes testadas por clique, Home/End e foco; composições de ambas as fórmulas, composição no banner individual, galeria de ingredientes no celular, menu móvel e opções 1/3/5 verificados. A altura da seção do jardim, depois da imagem carregada, permanece igual à versão anterior. As dimensões HTML da foto foram corrigidas para as dimensões reais do arquivo, 1491 × 1055, para reservar o espaço antes do carregamento.

Na comparação em 1440 px, a homepage passou de 7804 para 5378 px de altura; em 390 px, de 9135 para 7081 px. A imagem do kit usa os dois mockups originais, sem filtro de cor. Nenhum chamado real foi enviado ao SAC.
