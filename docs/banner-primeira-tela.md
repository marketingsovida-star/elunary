# Banner e faixa de diferenciais — 8 de dezembro de 2026

Etapa restrita à abertura, conforme pedido do usuário para trabalhar por partes. Produto físico / marca Elunary. Foto fornecida, paleta e tipografia do MIV, slogan oficial e CTA principal “Adquirir Kit”, com destino `/#rituais`.

## Imagem e enquadramento

Origem: `C:/Users/auxil/Downloads/2c30c701-c21b-44b0-a112-1f4c06de4dc1.png`, 1672 × 941 px. Arquivos públicos `images/banner-kit-elunary.webp` e `images/banner-kit-elunary-1024.webp`, usados em `srcset`. Somente conversão e redução para WebP; sem geração de imagem, mudanças nos rótulos ou edição criativa do arquivo.

No computador a foto é dimensionada pela altura, com largura automática, para manter os dois potes inteiros. A própria imagem suavizada completa o fundo; a foto principal não é ampliada por `cover`. No celular o enquadramento mantém os potes na área inferior e o texto acima, com limite proporcional à largura para não cortar Vital Rise em telas estreitas e altas. O conjunto cabe na primeira tela: cabeçalho de 64 px, cena flexível e faixa de 66 px (60 px nas telas menores). Incluído enquadramento específico para celular na horizontal.

O slogan tem três linhas; abaixo, duas linhas de apoio distinguem Vital Rise e Night Glow. O botão principal tem altura de 70 px no desktop, acabamento claro em marfim, nome em musgo e símbolo de dia e noite em um medalhão. Uma passagem breve de luz ocorre na entrada e outra no hover, junto de uma pequena rotação do medalhão; foco e redução de movimento são respeitados. Sua ação continua sendo acessar as opções do kit; não foi criado checkout ou preço. Os estilos da abertura ficam isolados em `src/banner.css`, importado por `src/atelier.css`.

## Faixa

Referências locais consultadas: Aora (`src/components/aora-home.tsx` e `src/styles.css`, loop de 24 s) e Henka (`src/styles.css`, loop de 38 s). Foram observados ritmo, espaçamento e continuidade; implementado um componente próprio nas cores Elunary.

- 7 dias de garantia.
- Ingredientes selecionados.
- Parcele até 12x.
- Zero glúten.
- Zero Lactose.

Os cinco textos acima e sua ordem foram fornecidos expressamente pelo usuário em 8 de dezembro de 2026, substituindo os diferenciais da primeira versão. Ícones atualizados para garantia, ingredientes, pagamento e selos. Garantia e parcelamento são informações comerciais fornecidas pelo usuário; não foram inferidos de outras marcas. Preços e URLs de checkout continuam aguardando cadastro.

Sem alegações médicas novas ou condições comerciais de outras marcas. Faixa musgo com texto marfim de 20 px (18 px nas telas menores), ícones oliva clara, espaçamento lateral de 24 px por item (19 px nas telas menores) e velocidade linear de 46 px/s. A duração é calculada da largura real do grupo com ResizeObserver, para não mudar a velocidade conforme fontes e viewport. Cada grupo repete os itens quatro vezes, e dois grupos iguais dão continuidade sem esticar o espaçamento na tela grande. Repetições são ocultas para tecnologias assistivas, que leem os cinco diferenciais uma vez. Uma luz suave atravessa o fundo da faixa em ciclo de 10 s. Pausa ao passar o ponteiro e botão explícito Pausar/Retomar interrompem o movimento e a luz. Com movimento reduzido, as animações param e a lista continua preenchendo a faixa, com rolagem horizontal disponível.

A animação contínua desta faixa é uma solicitação expressa do usuário e prevalece sobre a recomendação genérica de ausência de loops da Design Taste Frontend. O gate integral da proposta anterior permanece documentado em `validacao-campanha.md`; não constitui aprovação desta etapa. A verificação aqui foi focada no banner para preservar o restante do site.

## Verificação

- Build TypeScript/Vite e pré-renderização concluídos; sete testes de ofertas e cliente SAC aprovados.
- Copy-lint: 0 FAIL, 0 WARN.
- Chromium: 1440×900, 1366×768, 1920×1080, 2560×1080, 1280×720, 1024×768, 820×1180, 768×1024, 390×844, 375×667, 320×640, 320×1000 e 844×390. Sem rolagem lateral ou erros de execução; banner termina no limite da primeira tela, CTA acima da faixa e benefícios dentro da primeira tela. Conferidas as posições aproximadas dos dois potes dentro do palco e a ausência de interseção com o botão.
- Confirmados movimento, pausa, retomada, redução de movimento, repetições ocultas para leitores de tela e destino funcional do CTA. No teste desktop, 20 px no texto, cerca de 97,9 s para um grupo de 4503 px (46 px/s), sete itens aparecendo total ou parcialmente na largura de 1440 px; animações de luz da faixa e do botão presentes no estilo computado.
- Capturas revisadas visualmente nos tamanhos acima. As demais seções, galerias, fórmulas, ofertas e SAC não foram redesenhados nesta etapa.
