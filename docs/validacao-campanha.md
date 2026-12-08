GATE: OPEN 102 (rounds used up)

# Verificação da campanha botânica — 8 de dezembro de 2026

A linha acima é o resultado literal da Design Taste Frontend 2.5.1. O gate opinativo não deu aprovação geral. Todos os achados restantes estão transcritos abaixo; não houve waivers formais nem alterações nos arquivos da skill para silenciar o verificador.

Os requisitos do usuário prevalecem: MIV e slogan oficiais, cabeçalho compacto, seção do jardim com as mesmas dimensões, apresentação de ingredientes com rolagem horizontal no celular, contatos e SAC reais e quatro páginas. As regras genéricas de uma ou duas telas exatas por seção, ausência de abas/galeria e contatos fictícios não foram impostas ao site. O relatório mantém essas divergências abertas.

## Evidências independentes

- Build TypeScript/Vite e pré-renderização concluídos. Sete testes de ofertas e cliente SAC passaram.
- Navegador Playwright: quatro páginas em 320, 390, 768, 820, 1024, 1440 e 1920 px; nenhuma rolagem horizontal, imagem quebrada ou exceção de execução. Nove ofertas, compras desativadas, galerias, abas, composição na mesma URL, fechamento por Esc e retorno do foco conferidos.
- Fotografias dos seis ingredientes decodificadas. No teste adicional sem forçar decode, o terceiro cartão (green coffee) carregou ao usar os controles; o relatório genérico que o considera vazio não reproduziu esse comportamento. A rolagem do cartão é intencional, com controles Anterior/Próximo e teclado.
- Entrada da abertura e efeito picture-develops conferidos com movimento normal; o efeito terminou em is-done/filter:none. Movimento reduzido também conferido. Não há animação contínua ou WebGL.
- Perf da skill, três execuções por largura: 0 FAIL, 6 WARN. Transferência total de 1211,1 KiB no desktop e 943,1 KiB no celular, sem requisições quebradas nem deslocamento de layout medido. Medidas locais, sem equivalência com dados de usuários reais.
- Avisos de performance mantidos: peso das duas fontes oficiais, logos SVG sem lazy e dimensões intrínsecas de SVG/foto do jardim maiores que o quadro móvel. A foto e as fontes oficiais foram preservadas; os SVG são vetoriais, não bitmaps superdimensionados.
- Conferidas capturas completas e recortes em desktop, tablet e celular. A antiga medição com viewport móvel expandido foi descartada depois da correção do limite horizontal da imagem decorativa.
- Contraste secundário do resumo e foco sobre musgo corrigidos. O texto preservado no jardim tem 4,58:1 (AA para texto normal); a skill exige 7:1 e mantém o achado de nível AAA.
- Não foi enviado chamado válido ao SAC nem e-mail de teste; testes de serviço usam simulação. Não foram confirmados novos preços, contatos, benefícios, autoria ou dados comerciais.

## Direção e limites

Kind product/other. Hero fotográfico em duas camadas, inspirado pelo layout film (poster sem falso play); uma revelação picture-develops/film. Paleta e par tipográfico do MIV. Voz breve, factual e delicada. Copy-lint: 0 FAIL e 0 WARN. Nenhum nome de marca novo foi criado. Cinco ambientações geradas com os mockups atuais; os originais permanecem nas galerias. Fontes, prompts, referências e arquivos finais em [campanha-botanica.md](campanha-botanica.md). Sem imagens externas temporárias ou contatos de exemplo. Domínio e SAC já são reais.

A revisão visual foi feita em Chromium no Windows; não constitui certificação em todos os navegadores/dispositivos nem conformidade geral com as regras opinativas da skill. A avaliação estética final depende do usuário.

## Achados abertos do gate

- **flush** — section.atelier-hero.hero > div.atelier-stage > div.atelier-stage-picture > img "img: Vital Rise e Night Glow sobre pedra"
  its last line sits 0px above the lower edge of section.atelier-hero.hero, where the ground changes to section#produtos
- **flush** — section#essencia > div.life-mosaic-photo > img "img: Uma pausa tranquila em um jardim co"
  its first line sits 0px under the top edge of section#essencia, where the ground changes
- **flush** — section#essencia > svg.curved-edge
  its last line sits 0px above the lower edge of section#essencia, where the ground changes to section#duvidas
- **spill** — main#conteudo > section.atelier-hero.hero > div.atelier-light > svg.atelier-wave
  runs 30px past the bottom edge of the panel it sits on (main#conteudo > section.atelier-hero.hero > div.atelier-light > img.atelier-light-photo)
- **spill** — section.atelier-hero.hero > div.atelier-stage > div.atelier-stage-picture > img "img: Vital Rise e Night Glow sobre pedra"
  runs 380px past the bottom edge of the panel it sits on (main#conteudo > section.atelier-hero.hero > div.atelier-light > svg.atelier-wave)
- **button-styles** — (one screen)
  3 button styles on one screen: pill, outline #8b977b ("Adquirir só Night Glow"); pill, fill #2b4034 ("Adquirir Kit"); pill, fill #d8ddc8, outline #bfc7ac ("Vendas em breve"); the odd one out: "Vendas em breve"
- **button-styles** — (the page)
  5 button styles on the page: pill, fill #2b4034 x1 ("Adquirir Kit"); pill, fill #2b4034, outline #2b4034 x5 ("Adquirir Kit"); pill, fill #d8ddc8, outline #bfc7ac x1 ("Vendas em breve"); pill, outline #8b977b x2 ("Adquirir só Night Glow"); pill, fill #f3eee6, outline #f3eee6 x1 ("Adquirir Kit")
- **same-action** — header.header > div.header-inner > div.header-actions > a.shop-link "Adquirir Kit"
  "Adquirir Kit" appears 3 times in different looks: pill, fill #2b4034 and pill, fill #2b4034, outline #2b4034
- **same-action** — article.atelier-product.atelier-product--day > div.atelier-product-content > div.atelier-product-foot > a.button.btn "Adquirir só Vital Rise"
  "Adquirir só Vital Rise" appears 2 times in different looks: pill, fill #2b4034, outline #2b4034 and pill, outline #8b977b
- **same-action** — article.atelier-product.atelier-product--night > div.atelier-product-content > div.atelier-product-foot > a.button.btn "Adquirir só Night Glow"
  "Adquirir só Night Glow" appears 2 times in different looks: pill, fill #2b4034, outline #2b4034 and pill, outline #8b977b
- **copy-headline** — h1#atelier-title "Dar luz ao que a vida precisa."
  "Dar luz ao que a vida precisa." does not name what is sold (elunary vital rise night glow, elunary, vital, rise, from flags); only the line under it does
- **copy-headings** — h2#atelier-products-title "Um ritual para cada momento."
  "Um ritual para cada momento." names no product, part, place or section (10 headings like it; at most one brand line per page) (and 9 more like it: "Por dentro das fórmulas.", "Curcumina", "Vitamina C", "Green coffee", ...)
- **heading-scale** — h3#atelier-vital-rise "Vital Rise"
  an h3 at 51.8px, as large as the smallest h2 (39px) or larger (and 1 more like it: "Night Glow")
- **heading-scale** — h2#faq-title "Antes de escolher."
  h2 headings in 5 sizes, 39px ("Podemos ajudar?") to 60.5px (x1.55)
- **off-grid** — main#conteudo > section.support-prompt.wrap > div > p "Atendimento Elunary"
  left edge at 94px, 4px off the page margin at 90px (19 elements, like p:nth-of-type(2)); 2 more in this section off the grid too (h2#support-prompt-title at 94px, div at 94px)
- **text-contrast** — section#essencia > div.life-mosaic-copy > p:nth-of-type(2) "O nome une a lua e uma planta. Nas forma"
  body text in #ecefdf on #60704f reads 4.58:1 (needs 7:1)
- **section-gaps** — section#produtos / section#formulas
  169px between these sections, +69% against the median 100px
- **section-gaps** — section#rituais / section#essencia
  0px between these sections, -100% against the median 100px
- **photo-upscale** — div.ingredient-track > article.ingredient-card:nth-of-type(1) > div.ingredient-image.ingredient-image--photo-ingredient-curcuma > img "img: Fotografia de raízes, fatias e pó d"
  photo-ingredient-curcuma-640.webp: 400x164 shown at 271x270, blown up 1.65x
- **section-tile** — section#produtos "Um ritual para cada momento."
  the section is 1124px tall (1.25 screens at 1440x900), not one screen or two: the screen one screen on from its top (scroll 1800px) shows 224px of it and 676px of the next section, its heading "Por dentro das fórmulas." on screen
- **hero-screen** — section.atelier-hero.hero > div.atelier-stage > div.atelier-stage-picture > img "Vital Rise e Night Glow sobre pedra clar"
  "Vital Rise e Night Glow sobre pe" ends at 900px, below the hero's content line at 876px (the 900px screen less 24px) (SR-1)
- **section-height** — main#conteudo > section.support-prompt.wrap "Atendimento ElunaryPodemos ajudar?Tire d"
  the section is 181px tall (0.2 screens), 719px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- **section-height** — div#root > footer.footer "Dar luz ao que a vida precisa.ElunaryIní"
  the section is 364px tall (0.4 screens), 536px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)
- **section-height** — section#duvidas "Dúvidas frequentesAntes de escolher.Resp"
  the section is 656px tall (0.7 screens), 244px short of one screen (900px): every section after the hero is one screen or two, 2px either way (and 4 more like it: "Elunary: luz e natureza.", "Um ritual paracada momen", "Vital Rise + Night GlowO") (SR-2)
- **section-height** — section#essencia "Elunary: luz e natureza.A vida tem muita"
  the section starts at 3854px, 254px below the screen grid (4 x 900px): sections start on whole screens (SR-2)
- **section-height** — section#formulas "Por dentro das fórmulas.Conheça alguns d"
  the section starts at 2024px, 224px below the screen grid (2 x 900px): sections start on whole screens (and 4 more like it: "Vital Rise + Night GlowO", "Dar luz ao quea vida pre", "Dar luz ao que a vida pr") (SR-2)
- **section-air** — section#rituais > div.wrap > div.kit-separate "Prefere adquirir um só?Adquirir só Night"
  a top border across 100% of the container, between the section's content: sections and their parts are told apart by air and ground, not lines (SR-3)
- **one-section** — h2#faq-title "Antes de escolher."
  the screen at scroll 3854px (the top of section 5) shows 235px of section 6 and the heading of section 6 whole and the content of 2 sections, over 24px each beside section 5: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- **one-section** — h2#support-prompt-title "Podemos ajudar?"
  the screen at scroll 4500px (stride 5) shows 181px of section 7 and the heading of section 7 whole and the content of 2 sections, over 24px each beside section 6: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)
- **one-heading** — h2#atelier-products-title "Um ritual paracada momento."
  headings of two sections show whole on one screen at 14 of 98 scroll positions (14.3%; at scroll 250, 300, 350, 400px), here with "Vital Risee Night Glow": at most 3% on a desktop (SR-5)
- **container-edges** — section#essencia "Elunary: luz e natureza.A vida tem muita"
  the content of section 5 runs 0px from the left and 0px from the right (read from its outermost blocks: no .wrap): the page's container starts at 90px; the margin is 64-120px at 1440px (one container, equal margins, 2px either way) (SR-6)
- **container-edges** — main#conteudo > section.support-prompt.wrap "Atendimento ElunaryPodemos ajudar?Tire d"
  the content of section 7 runs 94px from the left and 94px from the right (read from its outermost blocks: no .wrap): the page's container starts at 90px (one container, equal margins, 2px either way) (SR-6)
- **container-edges** — div#root "Pular para o conteúdoVital RiseNight Glo"
  a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)
- **container-edges** — main#conteudo > section.atelier-hero.hero "Dar luz ao quea vida precisa.Vital Rise "
  the section needs exactly one in-flow child .wrap (it has 2 in-flow children, 0 .wrap) (and 8 more like it: "Dar luz ao quea vida pre", "Dar luz ao quea vida pre", section#rituais > svg.brand-ribbon.kit-ribbon) (SR-6)
- **container-edges** — section.atelier-hero.hero > div.atelier-stage > div.atelier-stage-picture > img "Vital Rise e Night Glow sobre pedra clar"
  "Vital Rise e Night Glow sobre pe" runs 432-1440px, outside the container lines of section 1 at 90-1350px: full width is for background layers and grounds only (SR-6)
- **container-edges** — main#conteudo > section.atelier-hero.hero > div.atelier-stage "Vital Risee Night Glow30 doses de cada f"
  a box runs 0-1440px, outside the container lines of section 1 at 90-1350px: full width is for background layers and grounds only (SR-6)
- **container-edges** — h2#life-title "A vida tem muitas formas.O cuidado també"
  the h2 starts 828px right of the container's left: every h1 and h2 starts on it, 2px either way (and 6 more like it: x 902, x 775, x 768) (SR-6)
- **container-edges** — section#essencia > div.life-mosaic-photo > img "Uma pausa tranquila em um jardim com luz"
  a <img> over half the container wide runs 0-756px, not on the container's lines at 0-1440px (and 8 more like it: "Quais são os produtos da", "O que vem em cada kit?Ca", "Posso escolher os produt") (SR-6)
- **row-lines** — section.atelier-hero.hero > div.atelier-stage > div.atelier-stage-picture > img "Vital Rise e Night Glow sobre pedra clar"
  "Vital Rise e Night Glow sobre pe" ends at 1440px, past the container's right line at 1350px (SR-7)
- **split-pair** — section#produtos > div.wrap > div.atelier-product-pair "Pela manhãVital Rise90 g · 30 dosesMais "
  the split's left column starts with a picture or a box, not text: text left, the visual right, on every split (SR-8)
- **split-pair** — section#rituais > div.wrap > div.home-kit-layout "ManhãNoiteKit Dia & NoiteOs dois rituais"
  the split's left column starts with a picture or a box, not text: text left, the visual right, on every split (SR-8)
- **split-pair** — section#formulas > div.formula-shell.wrap "Por dentro das fórmulas.Conheça alguns d"
  the split's columns are off the page's one pair of lines: its right column starts at x 493, the first split's at 736; its right column starts at x 493, on none of the split lines 625 (k=5), 732 (k=6), 839 (k=7) (SR-8)
- **empty-visual** — div.ingredient-track > article.ingredient-card:nth-of-type(3) > div.ingredient-image.ingredient-image--photo-ingredient-green-coffee > img "photo-ingredient-green-coffee.webp"
  the picture photo-ingredient-green-coffee.webp never loaded: its frame shows empty
- **spill** — main#conteudo > section.atelier-hero.hero > div.atelier-stage "Vital Risee Night Glow30 doses de cada f"
  runs 358px past the bottom edge of the panel it sits on (main#conteudo > section.atelier-hero.hero > div.atelier-light > img.atelier-light-photo)
- **cut-text** — div.wrap > div.ingredient-track > article.ingredient-card:nth-of-type(2) > h3 "Vitamina C"
  cut 80px at the right by the overflow of div#formula-panel-vital-rise > section.ingredient-garden.ingredient-garden--vital-rise (and 1 more like it: "Laranja como representaç")
- **text-only** — section#duvidas "Antes de escolher."
  the section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)
- **text-only** — main#conteudo > section.support-prompt.wrap "Podemos ajudar?"
  the closing section is only text: no picture, icon, mock or effect in it (2 sections like it at this width)
- **button-styles** — main#conteudo > section.support-prompt.wrap > a.button "Falar com o SAC"
  one button style (pill, fill #2b4034, outline #2b4034) in 4 heights: 46, 48, 51, 54px ("Falar com o SAC" 54px, "Adquirir Kit" 46px)
- **off-grid** — div.wrap > div.home-kit-layout > div.kit-offer > h3 "Kit Dia & Noite"
  left edge at 35px, 13px off the page margin at 22px (46 elements); 8 more in this section off the grid too (p:nth-of-type(2) at 35px, span:nth-of-type(1) at 35px, legend at 35px, label.quantity-option.selected at 35px, ...)
- **off-grid** — section#essencia > div.life-mosaic-copy > a.button.button-light "Adquirir Kit"
  left edge at 27px, 5px off the page margin at 22px (46 elements); 3 more in this section off the grid too (p.section-kicker at 27px, h2#life-title at 27px, p:nth-of-type(2) at 27px)
- **section-gaps** — section#duvidas / main#conteudo > section.support-prompt.wrap
  103px between these sections, +61% against the median 64px
- **photo-upscale** — main#conteudo > section.atelier-hero.hero > div.atelier-light > img.atelier-light-photo "img: atelier-light-1152.webp"
  atelier-light-1152.webp: 585x390 shown at 585x550, blown up 1.41x
- **photo-upscale** — section.atelier-hero.hero > div.atelier-stage > div.atelier-stage-picture > img "img: Vital Rise e Night Glow sobre pedra"
  atelier-kit-768.webp: 390x260 shown at 390x463, blown up 1.78x
- **photo-upscale** — div.ingredient-track > article.ingredient-card:nth-of-type(2) > div.ingredient-image.ingredient-image--photo-ingredient-vitamin-c > img "img: Fotografia de laranjas, uma delas c"
  photo-ingredient-vitamin-c-640.webp: 304x158 shown at 271x285, blown up 1.80x
- **edge-left** — #produtos p "Conheça Vital Rise e Night Glow."
  starts at x 1073.6; the lines are 90 and the column starts
- **edge-left** — #produtos h3 "Vital Rise"
  starts at x 92; the lines are 90 and the column starts
- **edge-left** — #produtos p.atelier-product-tagline "Mais disposição para o que o dia"
  starts at x 92; the lines are 90 and the column starts
- **edge-left** — #produtos h3 "Night Glow"
  starts at x 738; the lines are 90 and the column starts
- **edge-left** — #produtos p.atelier-product-tagline "Seu ritual para noites mais tran"
  starts at x 738; the lines are 90 and the column starts
- **edge-left** — #formulas div.formula-body "Vital RiseNight GlowCurcuminaAti"
  starts at x 492.8; the lines are 90 and the column starts
- **edge-left** — #formulas div.ingredient-track "CurcuminaAtivo presente na cúrcu"
  starts at x 492.8; the lines are 90 and the column starts
- **edge-left** — #formulas h3 "Curcumina"
  starts at x 492.8; the lines are 90 and the column starts
- **edge-left** — #formulas p "Ativo presente na cúrcuma."
  starts at x 492.8; the lines are 90 and the column starts
- **edge-left** — #formulas h3 "Vitamina C"
  starts at x 785.9; the lines are 90 and the column starts
- **edge-left** — #formulas p "Laranja como representação da vi"
  starts at x 785.9; the lines are 90 and the column starts
- **edge-left** — #formulas h3 "Green coffee"
  starts at x 1078.9; the lines are 90 and the column starts
- **edge-left** — #formulas p "Grãos de café verde, antes da to"
  starts at x 1078.9; the lines are 90 and the column starts
- **edge-left** — #formulas div.ingredient-bottom "Ver composição completaComposiçã"
  starts at x 492.8; the lines are 90 and the column starts
- **edge-left** — #formulas details.photo-credits "Créditos das fotografiasCurcumin"
  starts at x 492.8; the lines are 90 and the column starts
- **edge-left** — #rituais p "Vital Rise e Night Glow juntos.E"
  starts at x 1079.2; the lines are 90 and the column starts
- **edge-left** — #rituais p.moment "ManhãNoite"
  starts at x 750; the lines are 90 and the column starts
- **edge-left** — #rituais h3 "Kit Dia & Noite"
  starts at x 750; the lines are 90 and the column starts
- **edge-left** — #rituais p "Os dois rituais Elunary juntos.C"
  starts at x 750; the lines are 90 and the column starts
- **edge-left** — #rituais p "Estamos preparando o lançamento."
  starts at x 750; the lines are 90 and the column starts
- **edge-left** — #rituais p.offer-help "Preços e disponibilidade serão a"
  starts at x 750; the lines are 90 and the column starts
- **edge-left** — #rituais p.small.product-use-note "Cada kit contém os dois produtos"
  starts at x 750; the lines are 90 and the column starts
- **edge-left** — #essencia p.section-kicker "Elunary: luz e natureza."
  starts at x 828; the lines are 90 and the column starts
- **edge-left** — #essencia h2 "A vida tem muitas formas.O cuida"
  starts at x 828; the lines are 90 and the column starts
- **edge-left** — #essencia p "O nome une a lua e uma planta.Na"
  starts at x 828; the lines are 90 and the column starts
- **edge-left** — section.support-prompt.wrap p "Atendimento Elunary"
  starts at x 94; the lines are 90 and the column starts
- **edge-left** — section.support-prompt.wrap h2 "Podemos ajudar?"
  starts at x 94; the lines are 90 and the column starts
- **edge-right** — footer.footer div.footer-brand "Dar luz ao que a vida precisa."
  ends at x 587.1; the right line is 1350
- **edge-left** — footer.footer nav "ElunaryInícioVital RiseNight Glo"
  starts at x 637.1; the lines are 90 and the column starts
- **edge-left** — footer.footer nav "Conte com a genteFalar com o SAC"
  starts at x 1018.6; the lines are 90 and the column starts
- **edge-left** — footer.footer p "Não exceder a recomendação diári"
  starts at x 474.5; the lines are 90 and the column starts
- **edge-left** — footer.footer span "Luz. Natureza. Cuidado."
  starts at x 1242.8; the lines are 90 and the column starts
- **screen-short** — section.atelier-hero.hero section.atelier-hero.hero "Dar luz ao quea vida precisa.Vit"
  836px tall; one screen under the nav is 900px
- **screen-height** — #produtos section.atelier-collection "Um ritual paracada momento.Conhe"
  1124px, 1.25 screens; a section is exactly one or two (--h)
- **neighbour** — #formulas section.formula-botanicals "Por dentro das fórmulas.Conheça "
  framed, 33px of #rituais section.home-kit.section "Vital Rise + Night GlowO cuidado" shows
- **screen-height** — #rituais section.home-kit.section "Vital Rise + Night GlowO cuidado"
  1046px, 1.16 screens; a section is exactly one or two (--h)
- **neighbour** — #essencia section.life-mosaic "Elunary: luz e natureza.A vida t"
  framed, 69px of #duvidas section.faq.section "Dúvidas frequentesAntes de escol" shows
- **neighbour** — #duvidas section.faq.section "Dúvidas frequentesAntes de escol"
  framed, 54px of section.support-prompt.wrap section.support-prompt.wrap "Atendimento ElunaryPodemos ajuda" shows
- **screen-short** — section.support-prompt.wrap section.support-prompt.wrap "Atendimento ElunaryPodemos ajuda"
  181px tall; one screen under the nav is 900px
- **screen-height** — section.support-prompt.wrap section.support-prompt.wrap "Atendimento ElunaryPodemos ajuda"
  181px, 0.20 screens; a section is exactly one or two (--h)
- **neighbour** — section.support-prompt.wrap section.support-prompt.wrap "Atendimento ElunaryPodemos ajuda"
  framed, 364px of the footer shows
- **hero-fold** — section.atelier-hero.hero section.atelier-hero.hero "Dar luz ao quea vida precisa.Vit"
  starts at y 64, not under the nav
- **bleed-one-side** — #formulas h3 "Vitamina C"
  runs from x 316.4 out to the right viewport edge; the left side stays at 22
- **bleed-one-side** — #formulas p "Laranja como representação da vi"
  runs from x 316.4 out to the right viewport edge; the left side stays at 22
- **bleed-one-side** — #formulas h3 "Green coffee"
  runs from x 611.9 out to the right viewport edge; the left side stays at 22
- **bleed-one-side** — #formulas p "Grãos de café verde, antes da to"
  runs from x 611.9 out to the right viewport edge; the left side stays at 22
- **neighbour** — #produtos section.atelier-collection "Um ritual paracada momento.Conhe"
  framed, 14px of #formulas section.formula-botanicals "Por dentro das fórmulas.Conheça " shows
- **neighbour** — #rituais section.home-kit.section "Vital Rise + Night GlowO cuidado"
  framed, 163px of #essencia section.life-mosaic "Elunary: luz e natureza.A vida t" shows
