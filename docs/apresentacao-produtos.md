# Apresentações de Vital Rise e Night Glow

Refinamento de 8 de dezembro de 2026, após a adaptação Viva One. Etapa restrita às duas apresentações da homepage.

## Direção visual

Produto e informações compartilham uma grade de duas colunas. Vital Rise tem imagem à esquerda e texto à direita, em fundo marfim. Night Glow inverte as colunas e usa verde musgo com texto marfim. Nomes em Libre Caslon Display de 64 px; frase do produto em 24 px, descrição em 18 px e dados de sabor, conteúdo e rendimento em uma linha de leitura. Source Sans 3 continua sendo a fonte informativa.

Paleta: marfim `#F3EEE6`, papel `#FAF7F1`, musgo `#2B4034`, oliva clara `#B4B993`, verde secundário `#515E46` e marrom `#C3815F`. Botões preservam o acabamento aprovado. Fotografias com potes inteiros, em superfícies naturais; molduras com um canto mais suave retomam as curvas dos rótulos. As apresentações continuam com 900 px de altura na conferência de desktop 1440 × 900.

Os cinco ingredientes de cada fórmula ficam em uma faixa de aproximadamente 143 px, com ícone, nome e texto curto. A composição completa continua em um modal real. No celular e tablet, há rolagem horizontal nativa, indicadores clicáveis e navegação por teclado. Textos e imagens se organizam em coluna no celular; os títulos permanecem em uma linha.

## Imagens

Duas fotografias criadas com a ferramenta nativa `image_gen`, usando os mockups oficiais com selos enviados pelo usuário. Cena matinal com laranja para Vital Rise; cena em fundo musgo com melissa e linho para Night Glow. Nomes, grafismos, selos, pesos e doses conferidos visualmente.

- `public/images/intro-vital-rise-v2.webp` e versão `-560.webp`.
- `public/images/intro-night-glow-v2.webp` e versão `-560.webp`.

Arquivos principais: 1120 × 1120 px. Apenas conversão e redução para WebP após a geração. Prompts, referências e caminhos dos originais em [apresentacao-produtos-assets.json](apresentacao-produtos-assets.json). O banner e as galerias das ofertas preservam suas imagens.

## Verificação

- Build TypeScript, Vite e pré-renderização aprovados.
- Duas apresentações conferidas em 1920×1080, 1440×900, 1280×800, 1024×768, 901×768, 768×1024, 390×844 e 320×640: 16 combinações, sem overflow horizontal, imagem quebrada ou erro de execução.
- Títulos em uma linha, potes enquadrados, informações de sabor/peso/doses e composição completa conferidos.
- Modal, Escape, retorno de foco, seleção do último ingrediente, botão de compra avulsa e link da fotografia funcionando.
- Capturas reais do navegador revisadas no desktop e celular. Preferência de redução de movimento respeitada. A captura longa de elemento no celular pode incluir o link de acessibilidade fora da tela; a conferência da viewport confirmou que ele permanece oculto até receber foco.

O gate integral da adaptação anterior está documentado em [validacao-vivaone.md](validacao-vivaone.md), sem aprovação integral declarada. A validação desta revisão foi focada nas apresentações alteradas.
