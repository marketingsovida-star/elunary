# Elunary — adaptação da referência Viva One

Produto físico: Vital Rise, Night Glow e Kit Dia & Noite. Direção de 8 de dezembro de 2026.

Referência solicitada: https://usevivaone.com.br/, incluindo as páginas Essential, Hair e SAC. Inspecionados o site publicado e o projeto local Viva One. A adaptação usa estrutura, proporções e interações da referência com identidade e imagens Elunary. Nenhum preço, checkout ou depoimento da referência é usado.

## Direção

- Preservar integralmente a abertura aprovada: cabeçalho de 64 px no fluxo normal, quatro links, banner fornecido pelo usuário, texto alinhado ao CTA marrom `#C3815F` e faixa de 54/48 px.
- Paleta: marfim `#F3EEE6`, papel `#FAF7F1`, musgo `#2B4034`, oliva clara `#B4B993`, oliva `#858B5B` e marrom amostrado `#C3815F`. Libre Caslon Display nos títulos e Source Sans 3 nos textos.
- Seções individuais dos dois produtos com a proporção da referência: aproximadamente uma tela cada no desktop, título de 48 px, descrição de 19,5 px, ação de 56 px, produto grande e fileira de cinco cartões de ingredientes. No celular, produto acima do texto e rolagem nativa dos cartões.
- Oferta do kit apenas na homepage. Galeria e ofertas lado a lado, largura máxima de 1216 px, colunas com intervalo de 32 px, imagem quadrada, miniaturas, opções de 1/3/5 em linhas e informações comerciais em abas.
- Páginas individuais com o mesmo módulo de galeria/ofertas, composição completa em modal, preparo e consumo. Exatamente quatro páginas de conteúdo.
- Benefícios em seis cartões, dúvidas em coluna central de aproximadamente 896 px e atendimento com formulário central, seguindo a referência. O serviço real do SAC e a validação de anexos permanecem.

## Condições autorizadas pelo usuário

Garantia de 7 dias após o recebimento; frete grátis nas opções de 3 e 5 unidades, e nas de 3 e 5 kits, como na referência. Entrega nacional e parcelamento em até 12x. Prazo e custo de frete da opção de 1 são apresentados no checkout quando as vendas forem liberadas. Preços e checkouts Elunary continuam pendentes: nenhuma oferta permite comprar sem configuração válida. Não são importadas alegações de saúde dos produtos Viva One, dados de vendas ou avaliações.

## Imagens

Nove materiais finais criados com a ferramenta nativa `image_gen`, a partir dos mockups oficiais fornecidos: dois recortes de produto com transparência, três fotos do kit (1, 3 e 5 kits) e quatro fotos de produtos avulsos (3 e 5 unidades de cada). Todos foram salvos no projeto, em `public/images/ritual-*.webp`, com versões de 560 px e miniaturas de 180 px. Fotos quadradas de 1120 × 1120 px; recortes com aproximadamente 1115 × 1260 px. Originais gerados permanecem na pasta de imagens do Codex.

Prompts finais, ferramenta, caminhos de origem e destino estão em [campanha-vivaone-assets.json](campanha-vivaone-assets.json). Conversão e redução para WebP com preservação do alpha, sem edição criativa posterior. Na interface, o enquadramento dos recortes remove a margem externa e a área dos potes permanece inteira. Nomes, pesos, doses, selos e número de embalagens foram conferidos visualmente. São ambientações geradas dos mockups, sem ingredientes flutuantes, cenas surreais ou texto publicitário acrescentado às fotos. A imagem original aprovada do banner permanece inalterada.

## Movimento

Entrada única já existente na abertura, respostas discretas ao ponteiro, revelação fotográfica única na galeria (`picture-develops`, look film, 1600 ms), troca de imagem/quantidade acionada pelo usuário e ingredientes com rolagem nativa. Redução de movimento respeitada. As decisões expressas do usuário sobre banner, cores, loop da faixa, ausência de setas e comportamento do cabeçalho prevalecem sobre as regras genéricas das skills.


## Verificação da implementação

- TypeScript, build Vite e pré-renderização das quatro páginas e 404 aprovados. Sete testes de ofertas e cliente SAC aprovados.
- Revisão das quatro páginas em 320, 390, 768, 1024 e 1440 px: 20 combinações, sem rolagem horizontal, imagem quebrada, erro de execução ou erro de hidratação.
- Nove ofertas conferidas no desktop e no celular: 1/3/5 atualiza a foto e o conteúdo, quantidades de potes corretas, frete grátis indicado nas opções de 3 e 5 e compra bloqueada enquanto preço/checkout não estiverem cadastrados.
- Galeria por miniatura, navegação por teclado, abas comerciais por clique e teclado, duas composições completas em modal, Escape e retorno de foco conferidos. Fórmulas e modo de uso originais preservados.
- Ingredientes do celular com rolagem nativa, setas do teclado e indicadores clicáveis; sem setas visuais na interface. Perguntas expansíveis e links de atendimento conferidos.
- SAC: duas respostas interceptadas no navegador (erro e sucesso), preservação dos dados em erro, exigência de telefone para WhatsApp e exibição de protocolo. Nenhum chamado real ou notificação de teste enviado. Os testes unitários também cobrem arquivos e serialização da marca Elunary.
- Capturas completas de homepage, páginas individuais e SAC, em computador e celular, revisadas visualmente. Abertura aprovada preservada. Metadados e imagens de compartilhamento atualizados; endereços antigos continuam redirecionando para as seções equivalentes.
- Medidas finais de 1440 × 900: apresentações dos produtos com aproximadamente 900 px de altura; cartões de ingredientes de 290 px; oferta do kit com 928 px (referência: 916 px), benefícios com 797 px (referência: 795 px). A largura da oferta é 1216 px com intervalo de 32 px entre as colunas. As dúvidas têm mais perguntas por incluir as condições de compra e a situação de lançamento da Elunary.

O checker genérico da skill terminou em `GATE: OPEN 56`, com restrições de layout que conflitam com a referência e decisões já aprovadas pelo usuário. Resultado integral e justificativas em [validacao-vivaone.md](validacao-vivaone.md). Não é apresentado como gate aprovado. Copy-lint: 0 FAIL e 0 WARN.

## Refinamento das apresentações

Após o pedido de melhoria das seções de produto, as apresentações passaram a usar fotografias ambientadas, nome do produto em 64 px, frase em 24 px e ingredientes em uma faixa de aproximadamente 143 px. O Night Glow usa fundo musgo para diferenciar o ritual noturno. Mantida a altura de 900 px por apresentação no desktop. Esta revisão substitui o arranjo inicial de potes recortados e cartões de 290 px. Detalhes e validação em [apresentacao-produtos.md](apresentacao-produtos.md), incluindo duas imagens novas e seus prompts.
