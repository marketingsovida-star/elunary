# Banner e faixa de diferenciais — 8 de dezembro de 2026

Etapa restrita à abertura, conforme pedido do usuário para trabalhar por partes. Produto físico / marca Elunary. Foto fornecida, paleta e tipografia do MIV, slogan oficial e CTA principal “Adquirir Kit”, com destino `/#rituais`.

## Imagem e enquadramento

Origem: `C:/Users/auxil/Downloads/2c30c701-c21b-44b0-a112-1f4c06de4dc1.png`, 1672 × 941 px. Arquivos públicos `images/banner-kit-elunary.webp` e `images/banner-kit-elunary-1024.webp`, usados em `srcset`. Somente conversão e redução para WebP; sem geração de imagem, mudanças nos rótulos ou edição criativa do arquivo.

No computador a foto ocupa o fundo da abertura. No celular o enquadramento mantém os dois potes na área inferior e o texto acima, com uma transição suave da própria fotografia para o fundo. O conjunto cabe na primeira tela: cabeçalho de 64 px, cena flexível e faixa de 64 px (56 px nas telas menores). Incluído enquadramento específico para celular na horizontal.

O botão principal tem altura de 60 px no desktop, contraste musgo/marfim, contorno interno discreto, ícone de dia e noite, foco visível e respostas a hover/press. Sua ação continua sendo acessar as opções do kit; não foi criado checkout ou preço.

## Faixa

Referências locais consultadas: Aora (`src/components/aora-home.tsx` e `src/styles.css`, loop de 24 s) e Henka (`src/styles.css`, loop de 38 s). Foram observados ritmo, espaçamento e continuidade; implementado um componente próprio nas cores Elunary.

- Zero glúten e zero lactose: selos dos dois mockups oficiais.
- 30 doses por pote: rótulos e dados dos dois produtos.
- Preparo prático: fórmulas em pó, diluição em 100 ml de água fornecida pelo usuário.
- Cuidado de manhã à noite: combinação Vital Rise pela manhã e Night Glow antes de deitar.

Sem alegações médicas novas ou condições comerciais de outras marcas. Faixa musgo com texto marfim, ícones oliva clara, espaçamento lateral de 47 px por item (32 px nas telas menores) e loop linear de 34 s. Dois grupos iguais dão continuidade; o duplicado é oculto para tecnologias assistivas. Pausa ao passar o ponteiro e botão explícito Pausar/Retomar. Com movimento reduzido, a animação para e a lista pode ser percorrida horizontalmente.

A animação contínua desta faixa é uma solicitação expressa do usuário e prevalece sobre a recomendação genérica de ausência de loops da Design Taste Frontend. O gate integral da proposta anterior permanece documentado em `validacao-campanha.md`; não constitui aprovação desta etapa. A verificação aqui foi focada no banner para preservar o restante do site.

## Verificação

- Build TypeScript/Vite e pré-renderização concluídos; sete testes de ofertas e cliente SAC aprovados.
- Copy-lint: 0 FAIL, 0 WARN.
- Chromium: 1440×900, 1366×768, 1920×1080, 1024×768, 820×1180, 768×1024, 390×844, 375×667, 320×640 e 844×390. Sem rolagem lateral ou erros de execução; banner termina no limite da primeira tela, CTA acima da faixa, benefícios dentro da primeira tela e próxima seção abaixo dela.
- Confirmados movimento, pausa, retomada, redução de movimento, lista duplicada oculta e destino funcional do CTA.
- Capturas revisadas visualmente nos tamanhos acima. As demais seções, galerias, fórmulas, ofertas e SAC não foram redesenhados nesta etapa.
