GATE: OPEN 56 (rounds used up)

# Validação da adaptação Viva One

O checker genérico da Design Taste Frontend não equivale à aprovação desta entrega. Foram concluídas três rodadas; a primeira serviu a rota técnica `/index.html` e mostrou a página 404, corrigindo-se o alvo para o endereço local da homepage nas duas seguintes. Não foram editados arquivos da skill, criadas detecções de automação ou cadastrados waivers para ocultar resultados.

A decisão de produto segue o pedido expresso do usuário: estrutura e tamanhos da Viva One, banner e slogan aprovados, cabeçalho sem acompanhar a rolagem, faixa contínua sem controle de pausa visível, cartões móveis com rolagem e composições em modal. Isso conflita com as regras genéricas de altura exata de tela para todas as seções, uma única largura de conteúdo, título com categoria, ausência de gradientes/rotação estática, uniformidade de todos os botões e ausência de faixas/carrosséis.

Os resultados de contraste levaram ao escurecimento de textos secundários nas abas, dúvidas e cartões. A seleção responsiva da foto do banner também foi ampliada para fornecer mais pixels nas telas de celular. Os demais avisos de geometria foram conferidos visualmente e pelo navegador: títulos centralizados, galerias, margens diferentes por função, rodapé compacto e cartões parcialmente visíveis no carrossel são intencionais e seguem a referência. Nenhum overflow horizontal da página ou texto perdido dentro do cartão foi encontrado nas larguras de 320, 390, 768, 1024 e 1440 px.

O copy-lint passou com 0 FAIL e 0 WARN. Build, sete testes unitários, vinte combinações de página/largura e as interações comerciais e de atendimento passaram. A abertura também foi conferida nas quatorze dimensões usadas nas revisões anteriores. O SAC foi testado com respostas interceptadas, sem criar chamado real. A publicação não libera vendas: preços e checkouts continuam pendentes.

Saída integral final do checker, sem redução dos avisos:

```text
gate: checking http://127.0.0.1:4188/ (product); this takes a few minutes on a CPU Chrome
gate: rounds used up; 56 FAIL open
  FAIL spill            section#produtos > div.ritual-intro-inner > div.ritual-ingredients-heading > button.compos  [1440]
       runs 61px past the right edge of the panel it sits on (div.ritual-intro-inner > div.ritual-intro-main > div.ritual-intro-product > img)
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL spill            section#night-glow-ativos > div.ritual-intro-inner > div.ritual-ingredients-heading > butt  [1440]
       runs 61px past the right edge of the panel it sits on (div.ritual-intro-inner > div.ritual-intro-main > div.ritual-intro-product > img)
       fix: keep the box inside the panel it starts on: shrink it, or grow the panel to hold it
  FAIL marquee          section.elunary-banner.hero > div.banner-benefits > div.banner-benefits-window > div.banne  [1440, 390]
       a running line of text, cut mid-word at the edge of the screen in every still
       fix: drop the running line, or set it as full words that fit the screen
  FAIL text-only        section#duvidas "Perguntas frequentes"  [1440, 390]
       the closing section is only text: no picture, icon, mock or effect in it
       fix: give the section a visual: a photograph that fits, the real icons, or a UI fragment on a ground
  FAIL button-styles    (the page)  [1440, 390]
       3 button styles on the page: pill, fill #c3815f, outline #995b45 x3 ("Adquirir Kit"); pill, fill #faf7f1, outline #a5ae8d x2 ("Ver composição completa"); pill, fill #dce1cf, outline #bbc4aa x1 ("Vendas em breve")
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL button-styles    div.elunary-banner-scene > div.elunary-banner-copy.wrap > div.elunary-banner-message > a.b  [1440, 390]
       one button style (pill, fill #c3815f, outline #995b45) with labels in 2 sizes: 18, 22px ("Adquirir Kit", "Adquirir só Vital Rise")
       fix: one primary and one secondary button: one shape, one height per size, one label size
  FAIL cta              section#duvidas "Perguntas frequentes"  [1440, 390]
       the last section before the footer ends with no button
       fix: add the action: a button in the hero, one on every priced item, one in the closing section
  FAIL copy-headline    h1#banner-title "Viva o seu ritmo."  [1440]
       "Viva o seu ritmo." does not name what is sold (suplementos elunary, suplementos, elunary, from flags)
       fix: put the category noun in the h1 (and who it is for, or where), in 2 to 8 words
  FAIL copy-headings    h2#vital-rise-intro-title "Mais disposição para o que o dia pede."  [1440]
       "Mais disposição para o que o dia pede." names no product, part, place or section (3 headings like it; at most one brand line per page) (and 2 more like it: "Cuidado em cada escolha.", "Perguntas frequentes")
       fix: name the thing in every heading: the product, a part, the place or a section noun
  FAIL heading-scale    h2#vital-rise-intro-title "Mais disposição para o que o dia pede."  [1440]
       h2 headings in 2 sizes, 36px ("Cuidado em cada escolha.") to 48px (x1.33)
       fix: size headings by level: the h1 largest, one size per level, each level below the one above
  FAIL tilt             div.ritual-intro-inner > div.ritual-intro-main > div.ritual-intro-product > img "img: Emba  [1440, 390]
       rotated -8.0°
       fix: set it straight
  FAIL tilt             div.ritual-intro-inner > div.ritual-intro-main > div.ritual-intro-product > img "img: Emba  [1440, 390]
       rotated 8.0°
       fix: set it straight
  FAIL hero-screen      div.banner-benefits-track > ul.banner-benefits-group:nth-of-type(1) > li:nth-of-type(1) >   [1440]
       "7 dias de garantia" ends at 888px, below the hero's content line at 876px (the 900px screen less 24px) (SR-1)
       fix: keep the hero's content between the nav and 24px above the fold (and the action bar): shorten the picture or the text; a docked strip 96px at most
  FAIL hero-screen      div.banner-benefits-track > ul.banner-benefits-group:nth-of-type(1) > li:nth-of-type(2) >   [1440]
       "Ingredientes selecionados" ends at 888px, below the hero's content line at 876px (the 900px screen less 24px) (SR-1)
       fix: keep the hero's content between the nav and 24px above the fold (and the action bar): shorten the picture or the text; a docked strip 96px at most
  FAIL hero-screen      div.banner-benefits-track > ul.banner-benefits-group:nth-of-type(1) > li:nth-of-type(3) >   [1440]
       "Parcele até 12x" ends at 888px, below the hero's content line at 876px (the 900px screen less 24px) (and 4 more like it: "Zero glúten", "Zero Lactose", "7 dias de garantia") (SR-1)
       fix: keep the hero's content between the nav and 24px above the fold (and the action bar): shorten the picture or the text; a docked strip 96px at most
  FAIL section-height   div#root > footer.ritual-footer "Dar luz ao que a vida precisa.Não excede"  [1440]
       the section is 238px tall (0.3 screens), 662px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height   main#conteudo > section.ritual-care "Cuidado em cada escolha.Na fórmula, nos "  [1440]
       the section is 797px tall (0.9 screens), 103px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height (screen-short, screen-height) section#duvidas "Perguntas frequentesComo usar Vital Rise"  [1440]
       the section is 851px tall (0.9 screens), 49px short of one screen (900px): every section after the hero is one screen or two, 2px either way (and 1 more like it: "Vital Rise 90 g + Night ") (SR-2)
       fix: set the section to one screen or two (height: calc(var(--h,1) * 100vh), --h 1 or 2) and cut or split its content to fit
  FAIL section-height (screen-height) section#rituais "Vital Rise 90 g + Night Glow 150 g1 kit3"  [1440]
       the section's content does not fit it: its lowest content ends 888px below its top, past 856px (the section less 72px of bottom padding) (SR-2)
       fix: fit the content above the section's bottom padding (--padb), or make it two screens (.g2) in two groups
  FAIL section-air      section#rituais > div.ritual-separate "Prefere adquirir apenas um produto?Adqui"  [1440]
       a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)
       fix: take the rule out: sections and their parts are parted by their ground and the air between them
  FAIL one-section      div#root > footer.ritual-footer "Dar luz ao que a vida precisa.Não excede"  [1440]
       the screen at scroll 4614px (the top of section 7) shows 238px of section 7 and the content of 2 sections, over 24px each beside section 6: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-section      section#duvidas "Perguntas frequentesComo usar Vital Rise"  [1440]
       the screen at scroll 3628px (the top of section 5) shows 103px of section 6 and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (and 3 more like it
       fix: make each section exactly one screen or two, so a screen shows one section and no neighbour peeks
  FAIL one-heading      div.ritual-offer-grid > div.ritual-buy-panel > div.ritual-buy-heading > h2 "Kit Dia & Noit  [1440]
       headings of two sections show whole on one screen at 3 of 93 scroll positions (3.2%; at scroll 1950, 3650, 3700px), here with "Seu ritual de cuidado para a noi": at most 3% on a desktop (SR-5)
       fix: make the sections one screen tall so their headings sit a screen apart and two never share one
  FAIL container-edges  section#duvidas "Perguntas frequentesComo usar Vital Rise"  [1440]
       the content of section 6 runs 304px from the left and 304px from the right (read from its outermost blocks: no .wrap): the page's container starts at 80px; the margin is 64-120px at 1440px (one container, equal margins, 
       fix: use one container on every section and the nav (.wrap): one margin left and right, 64-120px on a desktop, 16-24px on a phone
  FAIL container-edges  main#conteudo > section.ritual-care "Cuidado em cada escolha.Na fórmula, nos "  [1440]
       the content of section 5 runs 200px from the left and 200px from the right (read from its outermost blocks: no .wrap): the page's container starts at 80px; the margin is 64-120px at 1440px (one container, equal margins, 
       fix: use one container on every section and the nav (.wrap): one margin left and right, 64-120px on a desktop, 16-24px on a phone
  FAIL container-edges  div#root "Pular para o conteúdoVital RiseNight Glo"  [1440]
       a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
       fix: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing
  FAIL container-edges  main#conteudo > section.elunary-banner.hero "Viva o seu ritmo.Mais disposição de dia "  [1440]
       the section needs exactly one in-flow child .wrap (it has 2 in-flow children, 0 .wrap) (and 7 more like it: "Viva o seu ritmo.Mais di", "Vital Rise · 90 g · 30 d", "Night Glow · 150 g · 30 ") (SR-6)
       fix: build the page as header.nav, a main of sections (each one in-flow .wrap plus background layers) and footer.closing
  FAIL container-edges  main#conteudo > section.elunary-banner.hero > div.elunary-banner-scene > div.elunary-banne  [1440]
       the <div> runs 0-1440px, outside the container lines of section 1 at 90-1350px: full width is for background layers and grounds only (and 5 more like it: "Vital Rise e Night Glow ", "7 dias de garantia", "Ingredientes se
       fix: keep it inside the container lines (.wrap): full width is for background layers and grounds only
  FAIL container-edges  div.ritual-offer-grid > div.ritual-buy-panel > div.ritual-buy-heading > h2 "Kit Dia & Noit  [1440]
       the h2 starts 768px right of the container's left: every h1 and h2 starts on it, 2px either way (and 11 more like it: x 564, x 439, "Cuidado em cada escolha.") (SR-6)
       fix: start the text on the container's left, or on the one split line every split shares
  FAIL container-edges  h2#ritual-care-title "Cuidado em cada escolha."  [1440]
       "Cuidado em cada escolha." is set centred across 1040px, over half the 1040px container: text that wide is set left (and 3 more like it: "Na fórmula, nos detalhes", "Perguntas frequentes", "Não exceder a recomendaç") (SR
       fix: set the text left (text-align: start)
  FAIL row-lines        main#conteudo > section.elunary-banner.hero > div.banner-benefits > div.banner-benefits-wi  [1440]
       a clipped carousel: its window runs 0-1440px, not on the container at 90-1350px; 1 item cut at rest (SR-7)
       fix: show every item inside the container, or stack them: no sideways scroller, no half-cut carousel
  FAIL row-lines        main#conteudo > section.elunary-banner.hero > div.elunary-banner-scene > div.elunary-banne  [1440]
       the <div> ends at 1440px, past the container's right line at 1350px (SR-7)
       fix: end it at the container's right line
  FAIL row-lines        main#conteudo > section.elunary-banner.hero > div.elunary-banner-scene > img.elunary-banne  [1440]
       "Vital Rise e Night Glow entre fo" ends at 1440px, past the container's right line at 1350px (SR-7)
       fix: end it at the container's right line
  FAIL row-lines        div.banner-benefits-track > ul.banner-benefits-group:nth-of-type(1) > li:nth-of-type(7) >   [1440]
       "Ingredientes selecionados" ends at 1440px, past the container's right line at 1350px (SR-7)
       fix: end it at the container's right line
  FAIL split-pair       section#night-glow-ativos > div.ritual-intro-inner > div.ritual-intro-main "Night Glow · 1  [1440]
       the two columns of the split start 81px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8)
       fix: top-align both columns of the split (align-items: start)
  FAIL split-pair       section#produtos > div.ritual-intro-inner > div.ritual-intro-main "Vital Rise · 90 g · 30   [1440]
       the two columns of the split start 54px apart at the top (centred on each other): a split's columns are top-aligned, 8px either way (SR-8)
       fix: top-align both columns of the split (align-items: start)
  FAIL cut-text         div.ritual-intro-inner > div.ritual-active-track > article.ritual-active-card:nth-of-type(  [390]
       cut 194px at the right by the overflow of section#night-glow-ativos
       fix: give the text room: no overflow clipping a line, no line past its box
  FAIL off-grid         section#rituais > div.ritual-offer-grid > div.ritual-buy-panel "Kit Dia & Noite Seu cuidad  [390]
       left edge at 16px, 5px off the page margin at 21px (15 elements)
       fix: move it onto the page margin, or the column edge its section uses
  FAIL right-edge       section#rituais > div.ritual-offer-grid > div.ritual-gallery "Vital Rise 90 g + Night Glow  [390]
       its right edge runs 4px past the content's right edge (370px, where 11 boxes end) (and 1 more like it: "Kit Dia & Noite Seu cuid")
       fix: end it on the content's right edge, like the other blocks of its section
  FAIL text-contrast    div.elunary-banner-copy.wrap > div.elunary-banner-message > p.elunary-banner-description.h  [390]
       body text in #2b4034 on #d5ccae reads 6.94:1 (needs 7:1)
       fix: body text in the ink at 7:1 or more; grey (4.5:1 or more) only for captions and labels
  FAIL section-gaps     main#conteudo > section.elunary-banner.hero / section#produtos  [390]
       26px between these sections, -69% against the median 83px
       fix: use one gap between sections (all within 25% of each other)
  FAIL bleed-one-side   section.elunary-banner.hero ul.banner-benefits-group "7 dias de garantiaIngredientes s"  [1440, 390]
       runs from x 4709.7 out to the right viewport edge; the left side stays at 90
       fix: bleed the visual to both edges or keep it on the .wrap lines
  FAIL edge-left        #produtos p.ritual-product-meta "Vital Rise · 90 g · 30 doses"  [1440]
       starts at x 170; the lines are 90 and the column starts
       fix: start it on the .wrap left line
  FAIL edge-left        #produtos h2 "Mais disposição para o que o dia"  [1440]
       starts at x 170; the lines are 90 and the column starts
       fix: start it on the .wrap left line
  FAIL edge-left        #produtos p.ritual-intro-description "Vital Rise reúne vitamina C, cur"  [1440]
       starts at x 170; the lines are 90 and the column starts
       fix: start it on the .wrap left line
  FAIL spill            #produtos p "Uma seleção dos ingredientes da "  [1440]
       x 80 to 321.2, the page runs 90 to 1350
       fix: keep it inside the .wrap; nothing past the right edge
  FAIL edge-left        #night-glow-ativos p.ritual-product-meta "Night Glow · 150 g · 30 doses"  [1440]
       starts at x 170; the lines are 90 and the column starts
       fix: start it on the .wrap left line
  FAIL edge-left        #night-glow-ativos h2 "Seu ritual de cuidado para a noi"  [1440]
       starts at x 170; the lines are 90 and the column starts
       fix: start it on the .wrap left line
  FAIL edge-left        #night-glow-ativos p.ritual-intro-description "Night Glow combina inositol, mel"  [1440]
       starts at x 170; the lines are 90 and the column starts
       fix: start it on the .wrap left line
  FAIL spill            #night-glow-ativos p "Uma seleção dos ingredientes da "  [1440]
       x 80 to 321.2, the page runs 90 to 1350
       fix: keep it inside the .wrap; nothing past the right edge
  FAIL screen-short     section.elunary-banner.hero section.elunary-banner.hero "Viva o seu ritmo.Mais disposição"  [1440, 390]
       836px tall; one screen under the nav is 900px
       fix: make the section one full screen (--h: 1, layout-v4.md section 2)
  FAIL screen-short     section.ritual-care section.ritual-care "Cuidado em cada escolha.Na fórmu"  [1440]
       797px tall; one screen under the nav is 900px
       fix: make the section one full screen (--h: 1, layout-v4.md section 2)
  FAIL screen-height    section.ritual-care section.ritual-care "Cuidado em cada escolha.Na fórmu"  [1440]
       797px, 0.89 screens; a section is exactly one or two (--h)
       fix: make the section exactly one or two screens (--h: 1 or 2)
  FAIL neighbour        section.ritual-care section.ritual-care "Cuidado em cada escolha.Na fórmu"  [1440]
       framed, 22px of #duvidas section.ritual-faq "Perguntas frequentesComo usar Vi" shows
       fix: keep the next section's heading and picture out of this screen
  FAIL hero-fold        section.elunary-banner.hero section.elunary-banner.hero "Viva o seu ritmo.Mais disposição"  [1440, 390]
       starts at y 64, not under the nav
       fix: the hero fills the first screen alone, its button inside it
  FAIL neighbour        #rituais section.ritual-offer-shell "Vital Rise 90 g + Night Glow 150"  [390]
       framed, 96px of section.ritual-care section.ritual-care "Cuidado em cada escolha.Na fórmu" shows
       fix: keep the next section's heading and picture out of this screen
  21 WARN (not blocking), first: scroll-reveal section#rituais > div.ritual-offer-grid ; same-action section#rituais > div.ritual-separate > ; same-action section#rituais > div.ritual-separate > ; copy-headings div.ritual-intro-inner > div.ritual-acti; copy-buttons div.elunary-banner-scene > div.elunary-b
Stop fixing: put these open FAILs and the waivers in your report, then finish.
GATE: OPEN 56 (rounds used up)

```
