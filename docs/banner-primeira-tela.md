# Banner e faixa de diferenciais — 8 de dezembro de 2026

Etapa restrita à abertura, conforme pedido do usuário para trabalhar por partes. Produto físico / marca Elunary. Foto fornecida, paleta e tipografia do MIV, slogan oficial e CTA principal “Adquirir Kit”, com destino `/#rituais`.

## Imagem e enquadramento

Origem: `C:/Users/auxil/Downloads/2c30c701-c21b-44b0-a112-1f4c06de4dc1.png`, 1672 × 941 px. Arquivos públicos `images/banner-kit-elunary.webp` e `images/banner-kit-elunary-1024.webp`, usados em `srcset`. Somente conversão e redução para WebP; sem geração de imagem, mudanças nos rótulos ou edição criativa do arquivo.

No computador a foto é dimensionada pela altura, com largura automática, para manter os dois potes inteiros. A própria imagem suavizada completa o fundo; a foto principal não é ampliada por `cover`. No celular o enquadramento mantém os potes na área inferior e o texto acima, com limite proporcional à largura para não cortar Vital Rise em telas estreitas e altas. O conjunto cabe na primeira tela: cabeçalho de 64 px, cena flexível e faixa de 54 px (48 px nas telas menores), reduzida em mais 6 px a pedido do usuário. Incluído enquadramento específico para celular na horizontal.

Entre 901 e 1100 px, a altura da foto também é limitada pela largura da tela, com transição suave no topo. Isso reserva espaço para o título ampliado sem sobrepor os potes. Conferidas adicionalmente as larguras de 901 e 960 px, com título em uma linha e descrição em até três.

O título “Viva o seu ritmo.” ocupa uma linha em todas as larguras verificadas. A descrição é um parágrafo contínuo em três linhas, justificado na largura do título e do botão, sem quebras manuais nem frases em blocos separados. Texto principal: “Mais disposição de dia e tranquilidade à noite com Vital Rise e Night Glow. Um só kit com 30 doses de cada para seu ritual de cuidado.” Os nomes dos produtos têm peso 600.

O parágrafo usa versões mais concisas quando há menos largura disponível, selecionadas por container queries relativas ao tamanho da fonte. As versões mantêm os dois produtos, disposição durante o dia, tranquilidade à noite e 30 doses de cada no kit. Apenas uma versão é exibida e exposta a leitores de tela. Isso preserva as três linhas sem reduzir o tamanho de leitura; na versão estreita a última linha mantém alinhamento natural para evitar grandes espaços entre palavras.

A pedido do usuário, o conjunto de título, descrição e botão foi reduzido visualmente em 5%, de forma uniforme, para equilibrá-lo com os produtos. A escala é aplicada ao bloco e preserva as proporções internas e o alinhamento. No desktop de 1440 px, o título tem tamanho visual próximo de 83 px e a descrição de 23 px; no celular de 390 px, cerca de 52 e 19 px. O bloco é centralizado no espaço disponível acima da foto nas telas menores. A frase oficial do MIV permanece nas demais áreas da marca.

Conforme a captura com marcações vermelhas enviada pelo usuário, o bloco usa a largura natural do título. Descrição e botão ocupam exatamente essa mesma largura, com as duas laterais alinhadas. CSS Grid e contenção de tamanho inline do parágrafo permitem esse ajuste sem medições em JavaScript ou alturas fixas de texto. Após a redução, em 1440 px os três elementos medem aproximadamente 483 px de largura; em 390 px, aproximadamente 300 px.

O botão principal usa o marrom quente `#C3815F`, amostrado diretamente das áreas coloridas dos rótulos dos mockups enviados pelo usuário, com texto verde muito escuro `#101A13`, formato arredondado e altura mínima de 60 px. Um degradê translúcido suave dá luz à parte superior; contorno, filete interno e sombras dão profundidade. A amostragem considerou os selos à direita e detalhes inferiores dos arquivos `Pote Vital Rise com selos.png` e `Pote Night Glow com selos.png`, em `C:/Users/auxil/Downloads/Elunary/`. Medianas por produto: `#C88360` e `#C07E5D`; mediana conjunta: `#C3815F`. Reflexos, texto escuro e fundo claro foram excluídos da seleção. Como os mockups têm iluminação e textura, foi usado um tom representativo das duas embalagens. Mantidos tipografia de 22 px e peso 650 no desktop, largura e alinhamento com o título.

No hover, o terracota clareia levemente, a sombra aumenta e um reflexo cruza o botão uma vez. Não há brilho em loop. A pressão reduz a elevação. Foco visível e preferência por movimento reduzido são respeitados. Sua ação continua sendo acessar `/#rituais`; não foi criado checkout ou preço. Os estilos da abertura ficam isolados em `src/banner.css`, importado por `src/atelier.css`.

## Faixa

Referências locais consultadas: Aora (`src/components/aora-home.tsx` e `src/styles.css`, loop de 24 s) e Henka (`src/styles.css`, loop de 38 s). Foram observados ritmo, espaçamento e continuidade; implementado um componente próprio nas cores Elunary.

- 7 dias de garantia.
- Ingredientes selecionados.
- Parcele até 12x.
- Zero glúten.
- Zero Lactose.

Os cinco textos acima e sua ordem foram fornecidos expressamente pelo usuário em 8 de dezembro de 2026, substituindo os diferenciais da primeira versão. Ícones atualizados para garantia, ingredientes, pagamento e selos. Garantia e parcelamento são informações comerciais fornecidas pelo usuário; não foram inferidos de outras marcas. Preços e URLs de checkout continuam aguardando cadastro.

Sem alegações médicas novas ou condições comerciais de outras marcas. A descrição usa os temas de disposição e tranquilidade já presentes nas frases dos produtos. Faixa musgo com texto marfim de 20 px (18 px nas telas menores), ícones oliva clara, espaçamento lateral de 36 px por item (30 px nas telas menores) e velocidade linear de 46 px/s. O último ajuste acrescentou 6 px de cada lado por item, no desktop e no celular, conforme pedido do usuário. A duração é calculada da largura real do grupo com ResizeObserver, para não mudar a velocidade conforme fontes e viewport. Cada grupo repete os itens quatro vezes, e dois grupos iguais dão continuidade sem esticar o espaçamento na tela grande. Repetições são ocultas para tecnologias assistivas, que leem os cinco diferenciais uma vez. Uma luz suave atravessa o fundo da faixa em ciclo de 10 s. Pausa ao passar o ponteiro ou focar a faixa pelo teclado interrompe o movimento e a luz. O botão Pausar/Retomar foi removido a pedido do usuário; a faixa ocupa toda a largura, sem reservar uma área para controles. Com movimento reduzido, as animações param e a lista continua preenchendo a faixa, com rolagem horizontal disponível.

A animação contínua desta faixa é uma solicitação expressa do usuário e prevalece sobre a recomendação genérica de ausência de loops da Design Taste Frontend. O gate integral da proposta anterior permanece documentado em `validacao-campanha.md`; não constitui aprovação desta etapa. A verificação aqui foi focada no banner para preservar o restante do site.

## Cabeçalho

Cabeçalho de 64 px com o mesmo degradê musgo da faixa, logotipo oficial em marfim e detalhe oliva na borda inferior. Fica no fluxo normal da página e sai da tela ao rolar, sem acompanhar a navegação. No desktop, a marca fica à esquerda e quatro links alinhados à direita: Vital Rise, Night Glow, Dúvidas e Atendimento. Mantidos tipografia, cores e sublinhado discreto no hover e na página ativa. O botão Adquirir Kit foi retirado do cabeçalho e do menu móvel; as ações de compra nas seções permanecem.

No celular, o menu apresenta os mesmos quatro links, na mesma ordem e com o mesmo tratamento visual entre eles. O logotipo volta ao início. O menu abre sobre o conteúdo sem alterar a altura da primeira tela; Escape fecha e devolve o foco ao botão. Dúvidas leva a `/#duvidas` a partir de qualquer página e fecha o menu. A âncora também funciona ao clicar novamente após voltar manualmente ao topo com o mesmo hash. A seção recebe uma margem de rolagem de 24 px, adequada ao cabeçalho que não acompanha mais a página.

A paleta das ações agora usa tokens compartilhados: marfim `#f3eee6`, texto verde escuro `#23392d`, oliva clara `#e1e7c1` no hover e contorno `#a5ae8d`. Aplicada aos CTAs de produtos, composição e atendimento; o CTA do banner usa o marrom amostrado dos rótulos na revisão mais recente. Ações secundárias mantêm fundo transparente; botões de venda indisponível continuam desabilitados e visualmente distintos. Tamanho do texto e espaçamento horizontal dos benefícios foram preservados ao reduzir a altura da faixa.

## Verificação

- Build TypeScript/Vite e pré-renderização concluídos; sete testes de ofertas e cliente SAC aprovados.
- Copy-lint: 0 FAIL, 0 WARN.
- Chromium: 1440×900, 1366×768, 1920×1080, 2560×1080, 1280×720, 1024×768, 820×1180, 768×1024, 390×844, 375×667, 320×640, 320×1000 e 844×390. Sem rolagem lateral ou erros de execução; banner termina no limite da primeira tela, CTA acima da faixa e benefícios dentro da primeira tela. Conferidas as posições aproximadas dos dois potes dentro do palco e a ausência de interseção com o botão.
- Confirmados movimento, pausa, retomada, redução de movimento, repetições ocultas para leitores de tela e destino funcional do CTA. Texto da faixa com 20 px no desktop, velocidade constante de 46 px/s; animação de luz da faixa e resposta do botão ao ponteiro.
- Após a revisão de texto, título com exatamente uma linha e descrição com duas ou três linhas em todas as 13 dimensões acima. Nenhum corte de texto ou rolagem lateral. Conferido também o estado visual do botão no hover.
- Na revisão de alinhamento, 14 dimensões foram conferidas, incluindo 901 e 960 px: diferenças inferiores a 1 px entre as larguras de título, descrição e botão; mesma borda esquerda; título em uma linha, parágrafo em até três e botão dentro da primeira tela.
- Após a redução de 5%, as mesmas 14 dimensões foram conferidas novamente: título em uma linha, descrição com exatamente três linhas, larguras alinhadas e botão dentro da primeira tela. Sem corte de texto ou rolagem lateral.
- Na correção para parágrafo corrido, as 14 dimensões foram repetidas: três linhas por quebra natural do texto, sem `<br>` ou linhas de frases independentes; largura do parágrafo igual à do título e do botão. Conferência visual no desktop e celular e build concluídos.
- Capturas revisadas visualmente nos tamanhos acima. As demais seções, galerias, fórmulas, ofertas e SAC não foram redesenhados nesta etapa.

- Na revisão do cabeçalho e da faixa, as 14 dimensões do banner foram verificadas novamente: três linhas no parágrafo, larguras alinhadas e primeira tela preservada. As quatro páginas foram verificadas em 320, 390, 768, 1024 e 1440 px, sem overflow horizontal; menu móvel, Escape e retorno de foco aprovados. Confirmadas ausência do botão de pausa, velocidade de 46 px/s, pausa por hover/foco e redução de movimento. Capturas desktop e celular revisadas visualmente.

- Na redução da faixa e revisão das ações, build e pré-renderização aprovados. Cabeçalho conferido nas quatro páginas em 320, 360, 361, 375, 390, 768, 1024 e 1440 px: 64 px de altura, sem sobreposição entre marca, links e controles, sem overflow horizontal. Menu, Escape e foco conferidos. Banner verificado nas mesmas 14 dimensões anteriores, mantendo título em uma linha, descrição em três e alinhamento do CTA; faixa de 60 px no desktop e 54 px no celular. Capturas da página completa, cabeçalho e celular revisadas visualmente.

- Na revisão da navegação, build e pré-renderização aprovados. Conferidas 20 combinações das quatro páginas em 320, 390, 768, 1024 e 1440 px: quatro links corretos, ausência do CTA no cabeçalho, altura de 64 px e ausência de overflow. O link Dúvidas chega à seção em todas as combinações, fecha o menu móvel e deixa o cabeçalho fora da tela após a rolagem. Conferidos clique repetido na mesma âncora, Escape e retorno de foco no menu. Capturas desktop e celular revisadas visualmente.

- Na nova redução da faixa, alturas verificadas de 54 px no desktop e 48 px no celular, mantendo texto, espaçamento e velocidade. As 14 dimensões do banner foram conferidas novamente: alinhamento de título, descrição e CTA, até três linhas no parágrafo, botão acima da faixa e ausência de overflow. Conferidos hover, foco visível, destino `/#rituais` e movimento reduzido. Capturas do desktop e celular revisadas visualmente; build e pré-renderização aprovados.

- Na revisão terracota do CTA, build e pré-renderização aprovados. Chromium confirmou fundo-base `rgb(180, 111, 84)`, texto `rgb(16, 26, 19)`, degradê de luz, sombras, mudança de cor no hover, foco visível e destino `/#rituais`. Redução de movimento conferida; capturas desktop e celular revisadas visualmente. Dimensões e conteúdo do banner e da faixa foram preservados.

- Na correção de cor a partir dos mockups, apenas fundo-base (`#C3815F`) e variação de hover (`#CC8D6C`) foram alterados no CSS; contorno, relevo, brilho e dimensões foram preservados. Build, pré-renderização e verificação do CTA no Chromium aprovados. Conferidos cor computada `rgb(195, 129, 95)`, hover, foco, destino `/#rituais`, redução de movimento e capturas desktop/celular.

- Na adaptação Viva One, a seleção responsiva da foto do celular passou a reservar 200vw, para considerar a largura da imagem ajustada pela altura e fornecer o arquivo maior nas telas densas. Enquadramento, texto, botão e altura da primeira tela permanecem iguais.
