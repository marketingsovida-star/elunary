# Campanha final Elunary — 7 de dezembro de 2026

As imagens e fórmulas deste registro continuam em uso. A composição da homepage foi revista depois, conforme [layout-editorial.md](layout-editorial.md), para agrupar os produtos, reduzir seções repetidas e concentrar a forma orgânica na abertura.

## Direção visual

Preservados os seis tons do MIV (marfim #F3EEE6, musgo #2B4034, oliva clara #B4B993, oliva #858B5B, terracota #B46F54 e café #403A33), Libre Caslon Display nos títulos e Source Sans 3 nos textos. Curvas, botânica e a seção do jardim são mantidas. A fotografia é o principal elemento expressivo; sem novos selos inventados, setas ou faixas superiores.

A Aora foi conferida em aoranutrition.com.br e em seus componentes locais: fotografia dos produtos, ingredientes e clareza da escolha. A Youra foi conferida em youra.com.br e no código local: uso da cor e alternância visual. A Elunary mantém a sua composição, logotipo e linguagem próprias.

Abertura com dois produtos em cenário de linho e oliveira; seções alternadas para manhã e noite com sabor e preparo em destaque; ingredientes na organização existente; kit na homepage; galeria com embalagem original, cena ambientada e kit. As quatro páginas, SAC, opções 1/3/5 e composição em pop-up são preservados. A seção do jardim conserva imagem e dimensões.

## Arquivos finais

| Arquivo                                  | Uso                                       | Origem                                               |
| ---------------------------------------- | ----------------------------------------- | ---------------------------------------------------- |
| `public/images/kit-botanical-final.webp` | Abertura, kit, galeria e compartilhamento | ImageGen integrado, usando os dois mockups oficiais  |
| `public/images/vital-rise-final.webp`    | Cena da manhã                             | ImageGen integrado, referência Vital Rise com selos  |
| `public/images/night-glow-final.webp`    | Cena da noite                             | ImageGen integrado, referência Night Glow com selos  |
| `public/images/vital-rise-official.webp` | Galeria da embalagem                      | Conversão WebP do PNG fornecido; arte sem alterações |
| `public/images/night-glow-official.webp` | Galeria da embalagem                      | Conversão WebP do PNG fornecido; arte sem alterações |

Referências: `Pote Vital Rise com selos.png` e `Pote Night Glow com selos.png`. As cenas foram produzidas pela ferramenta integrada, sem CLI/API externa. Conversão de formato em Pillow; o enquadramento dos mockups originais é feito em CSS. As imagens geradas são ambientações e a imagem original está disponível como primeira foto da galeria.

## Conteúdo atualizado

As fórmulas são as enviadas pelo usuário em 7 de dezembro. Night Glow: 150 g por pote, dose de 5 g em 100 ml de água 30 minutos antes de deitar, sabor natural de uva e vitamina B6 de 4 mg. Vital Rise: 90 g por pote, dose de 3 g em 100 ml pela manhã ou conforme orientação profissional, sabor natural de laranja e vitamina K2 (menaquinona-7). Excipiente q.s.p. uma dose em ambos. A menção inicial a 150 g no texto do Night Glow foi interpretada como conteúdo do pote, coerente com a embalagem; a dose de uso é 5 g.

## Verificação

Build e sete testes existentes passaram. Browser: quatro páginas em 320, 390, 768, 1024, 1440 e 1920 px; imagens carregadas; galeria de três fotos; cenas do banner; menu móvel; composições completas com 16 e 22 linhas; B6, sabores e 100 ml; ofertas 1/3/5; validação obrigatória do SAC sem envio real. Sem overflow horizontal e sem erros JavaScript. A altura da seção do jardim foi comparada à publicação anterior no mesmo navegador e preservada nas seis larguras.

## Prompts finais

### Kit / abertura

Use case: compositing. Asset: premium photographic website hero for Elunary, landscape 3:2, no webpage text. Image 1 is the EXACT official Vital Rise jar; image 2 is the EXACT official Night Glow jar. Replace their white studio background with an art-directed contemporary botanical still life, keeping the jars and printed label artwork faithful. Preserve vertically ribbed white caps, proportions, ELUNARY wordmark/sprout, organic olive/moss flowing leaves, terracotta ZERO GLÚTEN and ZERO LACTOSE seals, product names and 90 g · 30 doses / 150 g · 30 doses. Arrange BOTH jars fully visible on the RIGHT 50% of the frame, Vital Rise left of Night Glow, almost frontal. Jars about 42% of frame height, bases at 80% height, small natural gap and real grounded shadows. Left 45% is clean warm ivory plaster wall #F3EEE6 with soft fine botanical shadows and ample quiet space for HTML headline. A soft low curved olive-green linen-covered surface, warm travertine floor edge, one graceful living olive branch entering from upper right and a few blurred foreground leaves at lower far right. Daylight from left is soft and luminous, tactile fine linen, subtle film grain, real editorial photography for a delicate high-end natural wellness brand. Color palette ivory, moss #2B4034, olive #858B5B and only restrained terracotta details from packaging. Restrained real set design, generous space, no clutter, no dramatic orange wash, no thick staged pedestal, no sparkles, no floating products, no additional text, no watermark. Treat reference labels as immutable brand assets; do not invent or redesign packaging.

### Vital Rise

Use case: compositing. Asset: photographic product campaign, portrait 4:5, for Elunary Vital Rise. The attached image is the exact official jar to preserve: keep ALL label design and words unchanged, ribbed white lid, sprout logo, ELUNARY, Vital Rise, 'Mais disposição para o que o dia pede', 90 g · 30 doses, terracotta zero gluten and zero lactose seals. Remove only the plain studio environment and place the same jar almost frontal, fully visible, centered slightly right, occupying 60% of image height. A real sunlit botanical home atelier: warm ivory plaster, gentle blurred living olive foliage at upper left, a small slender clear glass of water behind the jar on left, one subtle natural orange peel curl in the lower left foreground to suggest its natural orange flavor. Jar rests on a pale limestone counter with a quiet moss green linen fold. Morning sunlight through sheer linen softly draws one diagonal shadow. Elegant real editorial still-life photography, delicate, tactile, serene and contemporary. Palette official ivory #F3EEE6, moss #2B4034, olive #858B5B with a restrained natural orange accent. Natural optical depth and fine material detail, no exaggerated bloom, no hard arch backdrops, no generated graphic overlay, no extra text, no watermark, no 300 g, no people, no plastic plants, no floating objects. Preserve reference packaging meticulously.

### Night Glow

Use case: compositing. Asset: elegant real photographic product campaign, portrait 4:5, for Elunary Night Glow. The attached image is the EXACT official jar: preserve ribbed white lid, proportions, sprout logo, ELUNARY, Night Glow lettering on two lines, 'Seu ritual de cuidado para a noite', 150 g · 30 doses, moss and olive sweeping botanical design and terracotta ZERO GLÚTEN / ZERO LACTOSE seals on the upper right. Place this exact fully visible jar near center, occupying 60% of image height. A calm contemporary botanical evening still life on a muted olive linen-covered limestone console, a few fresh dark purple grapes and ONE vine leaf near the lower right, small delicate clear glass of water behind jar left. Background soft deep moss-green painted wall #2B4034, light linen curtain softly out of focus on left. Diffused gentle twilight from left and warm reflected natural room light make the ivory label clear and luminous; foliage shadows are soft. Quiet, feminine, tactile, premium editorial natural wellness photography, coherent with sunlit ivory/olive Vital Rise campaign, evening character but not dark or clinical. Balanced simple art direction, authentic materials, graceful organic shadow. Do not change or redesign packaging or seals, no extra text, no graphic moon, no stars, no magical glow, no pills, no person, no giant lamp, no clutter, no watermark.
