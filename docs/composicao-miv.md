# Elunary — composição a partir do MIV

Histórico: esta proposta foi substituída em 8 de dezembro de 2026 pela direção descrita em [campanha-botanica.md](campanha-botanica.md).

Revisão após rejeição das ambientações de rotina e dos dois estudos gráficos. A Aora serve de referência para o ritmo comercial da página: abertura forte e apresentações amplas de cada fórmula. O manual Elunary define as imagens, a tipografia e a paleta. As imagens anteriores das propostas não são reaproveitadas nesta direção.

Paleta: marfim #F3EEE6, musgo #2B4034, oliva #858B5B, oliva clara #B4B993, terracota #B46F54 e café #403A33. Fonte de expressão: Libre Caslon Display; texto: Source Sans 3. Alinhamento à esquerda e mensagens breves. O movimento visual vem da alternância das cenas, curvas e luz, sem acrescentar animações automáticas.

```
Cabeçalho compacto
Banner fotográfico do kit + curva inferior
Introdução breve aos dois momentos
Foto da manhã | Vital Rise e preparo
Night Glow e preparo | Foto da noite
Ingredientes em abas + composição em modal
Imagem do kit | seleção 1 / 3 / 5
Jardim da marca, dúvidas e atendimento
```

O par de cartões de produto passa a ser duas apresentações amplas, alternadas. A curvatura dos rótulos aparece nas passagens entre seções. As quatro páginas, modal de composição, fórmulas, ofertas sem preço e SAC permanecem. Imagem e dimensões da seção do jardim são preservadas.

## Imagens finais

- `public/images/elunary-miv-hero.webp`: atualização do cenário original `kit.webp`, com os dois mockups atuais, Vital Rise 90 g e Night Glow 150 g.
- `public/images/vital-rise-miv.webp`: atualização de `vital-rise.webp`, preservando a mulher na janela, o copo e a luz da manhã; troca do pote antigo de 300 g pelo mockup atual de 90 g com selos.
- `public/images/night-glow-miv.webp`: atualização de `night-glow.webp`, preservando luminária, madeira e livro; troca pelo mockup atual de 150 g com selos.

As três ambientações foram editadas com ImageGen integrada, a partir dos cenários do MIV e dos mockups oficiais. São imagens geradas/editadas, não fotografias de produtos físicos. Conversão WebP com Pillow, sem retoques por código. As fotografias reais dos ingredientes e seus créditos continuam disponíveis na seção correspondente. Os mockups originais ficam na galeria individual.

## Validação

Build e sete testes existentes aprovados. Quatro páginas conferidas no navegador em 320, 390, 768, 1024, 1440 e 1920 px, sem overflow horizontal ou erros JavaScript. Verificados: três cenas da abertura, seis fotos reais dos ingredientes, créditos/licenças, composição completa com vitamina B6 de 4 mg e MAG TREO, ofertas de 1/3/5 kits bloqueadas para compra e mockups originais na segunda foto da galeria. A galeria em telas estreitas recebeu largura explícita para evitar que a altura determinasse uma largura maior que a tela. Capturas completas e das apresentações dos produtos revisadas em desktop e celular.

## Prompts finais

### hero

Use case: compositing / precise-object-edit. This is an update of an established Elunary brand photograph from its official visual identity manual. Image 1 is the EDIT TARGET: preserve its recognizable art direction, original materials, depth, sunlight, colors, background story and character. Subsequent images are immutable official current packaging references used to replace only the old jars with the correct current jars. Preserve ribbed white caps, ELUNARY sprout/wordmark, botanical label artwork, original product type, legible wording and terracotta ZERO GLÚTEN / ZERO LACTOSE seals. Never invent different labels. Photographic, natural analog rendering, modest dynamic range, authentic fine texture. No magic, fantasy landscape, oversized leaves, sparkles, dew, exaggerated HDR or CGI polish, no extra typography, no watermark. Image 1 is the original brand's kit scene on pale travertine with softly blurred foliage and warm blush/ivory wall. Image 2 is exact Vital Rise 90 g 30 doses current jar. Image 3 is exact Night Glow 150 g 30 doses current jar. Final wide horizontal 3:2 hero. Retain the soft simple foliage above right, travertine surface and warm daylight of Image 1. Recompose the pair into the right 53% of the frame, fully visible, around 54% frame height, bases at 85% frame height. Natural slight stagger and actual sizes from references, Night Glow slightly behind but never enormous. Extend a calm pale warm ivory wall over the left 46% for HTML text. Original soft shadows from real leaves cross the wall lightly, not the labels. Preserve tangible original identity-manual scene, with more breathing space, editorial product campaign. Product texture must be the same plain white plastic as the reference, no reflective glaze. Vital Rise says 90 g, never 300 g.

### day

Use case: compositing / precise-object-edit. This is an update of an established Elunary brand photograph from its official visual identity manual. Image 1 is the EDIT TARGET: preserve its recognizable art direction, original materials, depth, sunlight, colors, background story and character. Subsequent images are immutable official current packaging references used to replace only the old jars with the correct current jars. Preserve ribbed white caps, ELUNARY sprout/wordmark, botanical label artwork, original product type, legible wording and terracotta ZERO GLÚTEN / ZERO LACTOSE seals. Never invent different labels. Photographic, natural analog rendering, modest dynamic range, authentic fine texture. No magic, fantasy landscape, oversized leaves, sparkles, dew, exaggerated HDR or CGI polish, no extra typography, no watermark. Image 1 edit target is the original Elunary Vital Rise morning photo with woman opening a green framed window, natural foliage outdoors, green wall, water glass and stone counter. Image 2 is exact official Vital Rise 90 g with seals. Final horizontal 3:2 photograph. Preserve this exact room, human background presence, camera angle, natural morning story, light and green/copper/ivory palette. Replace ONLY the old 300 g product jar with the correct official 90 g jar from Image 2 in the same foreground location. Current jar label entirely readable, official proportions, white ribbed cap, current flowing green leaves and both terracotta seals in original location. Keep the woman softly out of focus, no new people or hands in foreground. Correct product weight is 90 g · 30 doses. Do not reproduce the old 300 g label. No other changes or added items.

### night

Use case: compositing / precise-object-edit. This is an update of an established Elunary brand photograph from its official visual identity manual. Image 1 is the EDIT TARGET: preserve its recognizable art direction, original materials, depth, sunlight, colors, background story and character. Subsequent images are immutable official current packaging references used to replace only the old jars with the correct current jars. Preserve ribbed white caps, ELUNARY sprout/wordmark, botanical label artwork, original product type, legible wording and terracotta ZERO GLÚTEN / ZERO LACTOSE seals. Never invent different labels. Photographic, natural analog rendering, modest dynamic range, authentic fine texture. No magic, fantasy landscape, oversized leaves, sparkles, dew, exaggerated HDR or CGI polish, no extra typography, no watermark. Image 1 edit target is the original Elunary Night Glow photo with wooden bedside table, closed cream book, copper reading lamp, soft nighttime blue window and natural plant branch. Image 2 is exact official Night Glow 150 g jar with seals. Final horizontal 3:2 photograph. Preserve the exact believable room, camera angle, warm copper lamp, rich wooden table, light direction, natural nighttime mood and original composition. Replace ONLY the old jar with the new official Night Glow jar in the same position and scale, maintaining actual reference proportions. Its cream label, ELUNARY, Night Glow two-line title, 'Seu ritual de cuidado para a noite', 150 g · 30 doses, sweeping moss/olive leaves and upper-right terracotta gluten/lactose seals must be sharp and faithful. Remove the small artificial crescent moon in the window; leave the blurred nighttime foliage. Plain real white plastic without CGI polish. No new objects.
