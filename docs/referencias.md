# Referências e decisões

Consultadas em 2 de dezembro de 2026.

## Fontes

- [Pasta oficial Elunary](https://drive.google.com/drive/folders/1CKNBdmzSy7hAFygDN1igCgd5MOQCL4uk).
- [Manual de identidade visual — prova digital](https://drive.google.com/file/d/1QbvbbZRMJk2IR31WCnjr1vAqetCpDdym/view): cores, fontes, assinatura, conceito, frases dos produtos e imagens.
- [Manifesto dos arquivos](https://drive.google.com/file/d/1CP9vzsa2BFUlrGdEftqsNiZmyQNdYnLh/view): origem dos ativos oficiais.
- [Rótulo Night Glow](https://www.canva.com/design/DAHcljFrHv8/rwlmY0RJINBtyDX-aDtOMA/edit), lido na aba aberta do navegador do usuário.
- [Rótulo Vital Rise](https://www.canva.com/design/DAHcmOdA344/RKerEILDoj9c7byPds4qEw/edit), lido na aba aberta do navegador do usuário.
- Projetos locais Aora (`aora-caps`), Duet (`duet-health`) e Goldie (`mafe-sparkle-project`): referência de organização de navegação, apresentação de duas fórmulas e seleção de ofertas. Nenhuma informação comercial ou de autoria dessas marcas foi transferida.

## Conteúdo considerado

- Vital Rise: pote de 90 g, 30 doses; 3 g diluído em água pela manhã. Sabor laranja.
- Night Glow: pote de 150 g, 30 doses; 5 g diluído em 10 ml de água, 30 minutos antes de deitar.
- A orientação profissional e a embalagem que acompanha o produto prevalecem no uso.
- As composições foram transcritas dos rótulos, sem atribuir benefícios individuais aos ingredientes.
- O rótulo Night Glow não informa claramente a dose de vitamina B6; o site identifica a informação como não informada, sem presumir uma dose.
- O sabor Night Glow não está identificado no rótulo; não foi inventado.
- Não foi identificada autoria médica/nutricional da marca; o site não atribui autoria.
- Nenhum telefone do fabricante é apresentado como atendimento comercial da Elunary. O SAC usa o mesmo serviço central dos sites Ossentis e Duet.

## Pendências conhecidas

1. Os mockups são os conceituais do MIV, autorizados como provisórios pelo usuário. O Vital Rise aparece com 300 g na imagem antiga, mas o rótulo atual indica 90 g. O texto do site usa 90 g; as imagens têm uma legenda informando que a embalagem está em atualização.
2. Fórmulas e rótulos são referências em preparação; confirmar suas versões finais antes do lançamento.
3. Preços e links de pagamento das nove ofertas não foram fornecidos. As vendas permanecem desativadas até a configuração válida de cada oferta.
4. Canais comerciais, CNPJ da marca, prazo de entrega, política de troca, desconto e frete não foram confirmados. Não se criaram dados comerciais para preencher essas lacunas.

## Troca das imagens

Substituir `public/images/hero-garden-v2.webp`, `vital-rise.webp` e `night-glow.webp`. A abertura e a oferta do kit usam o novo cenário botânico, enquanto os produtos avulsos ainda usam as imagens do MIV. Manter a proporção visual ou ajustar `object-position` nos seletores correspondentes de `src/design.css`. Remover as legendas de imagem ilustrativa nos componentes de `App.tsx` e `brand-experience.tsx` quando as embalagens finais estiverem aprovadas.

## Redesenho

O cenário da abertura e as fotografias botânicas de cúrcuma, melissa, passiflora e café verde são ilustrações fotográficas produzidas com ImageGen. A direção e os prompts estão em `redesenho.md`. Os cartões não exibem quantidades; a composição completa preserva os valores dos rótulos no pop-up.
