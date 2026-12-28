# Ramos & Cunha: brief de design

Origem do sistema de design: `src/app/globals.css` (tokens em `:root`) e `src/components/`.
Os pontos marcados "(assumido)" foram deduzidos do código e do pedido e ainda não foram confirmados.

## Product
Site institucional de uma empresa angolana de paisagismo e jardinagem, com painel de administração.
O objectivo principal é levar o visitante a pedir uma proposta. O secundário é provar competência: projectos, método e contactos.

## Audience and voice
- Proprietários, condomínios, empresas e instituições em Luanda e no resto de Angola (assumido).
- Português de Angola, com a grafia já usada no site ("projectos", "acção"). Tratamento formal, frases curtas.

## Mood
Institucional, profissional, sóbrio. A personalidade vem do ofício: fotografia real e desenho de plantas de jardim.

## Brand
- Tipo de letra: Poppins, só direita (sem itálico), pesos 400, 500 e 600.
- Cor: branco como fundo, verde-floresta para áreas de peso, um único verde de acção para botões e ligações. A terracota fica reservada ao "&" do logótipo.
- Sem fotografia, as imagens são substituídas por uma planta de jardim desenhada (`src/components/Plan.tsx`), sempre igual para o mesmo projecto.

## References
Nenhuma indicada ainda. Ver Open questions.

## Constraints
- Contraste mínimo de 4,5:1 no texto e alvos de toque de 44 px.
- Telemóvel primeiro, ligações lentas: poucas fontes, pouco JavaScript.
- Todos os textos e imagens da página inicial são editáveis em `/admin/conteudo`.
- Nunca apresentar fotografias de banco de imagens como projectos da empresa.

## Decisions log
- 2026-12-27: retirados numeração de secções, etiquetas em maiúsculas, itálicos nos títulos e fundo creme. Pareciam editoriais, não institucionais.
- 2026-12-27: destaque dividido (texto e imagem lado a lado) em vez de texto sobre fotografia, para o texto se ler com qualquer imagem.
- 2026-12-27: serviços em lista e não em cartões, para a descrição ter espaço e a lista crescer sem quebrar.
- 2026-12-27: nova secção "Como trabalhamos", com quatro passos editáveis.

## Open questions
- Os quatro passos de "Como trabalhamos" descrevem o processo real da empresa? (assumido)
- Os números (+50 projectos, +9 anos, 100%) são reais?
- Telefone, email, WhatsApp e redes sociais definitivos.
- Há um logótipo oficial além do monograma R/C?
- Que sites ou empresas servem de referência, e o que aproveitar ou evitar de cada um?
