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
- Sem fotografia, as imagens são substituídas por uma planta de jardim desenhada (`src/components/Plan.tsx`) ou por um alçado (`src/components/Elevation.tsx`), sempre igual para o mesmo projecto.

## References
Escolhidas pela pesquisa de 2026-12-28 e ainda não confirmadas pela empresa (assumido).

| Site | Aproveitar | Evitar |
|---|---|---|
| [idverde](https://idverde.co.uk/) | Serviços apresentados por necessidade e tipo de cliente | Verde-lima e fundo creme |
| [Topiaris](https://www.topiaris.com/) | Imagem de topo a toda a largura e frase de abertura grande | Menu escondido no computador |
| [Ruppert](https://www.ruppertlandscape.com/) | Números da empresa logo a seguir ao topo | Blocos de cor repetidos |
| [BrightView](https://www.brightview.com/) | Telefone sempre visível, painel de texto junto à imagem | Várias faixas de aviso antes do conteúdo |
| [Gibbs](https://www.gibbslandscape.com/) | Contacto e pedido de proposta no cabeçalho | Texto sobre fotografia escurecida |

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
- 2026-12-28: destaque com imagem a toda a largura e texto num painel verde. Substitui o destaque dividido e mantém o texto legível com qualquer imagem.
- 2026-12-28: números logo a seguir ao destaque, barra de contactos no cabeçalho e secção "Para quem trabalhamos".
- 2026-12-28: sem fotografia, o desenho depende da categoria do projecto (jardim, pátio ou alameda). O destaque usa um alçado (`src/components/Elevation.tsx`).
- 2026-12-28: fotografias reduzidas no browser antes do envio (2000 px no lado maior), porque as de telemóvel passavam do limite de 4 MB e pesavam em ligações lentas.
- 2026-12-28: imagem de partilha fixa com o nome da empresa, em vez da fotografia de destaque, que pode não existir.

## Open questions
- Os quatro tipos de cliente de "Para quem trabalhamos" estão correctos? (assumido)
- Os quatro passos de "Como trabalhamos" descrevem o processo real da empresa? (assumido)
- Os números (+50 projectos, +9 anos, 100%) são reais?
- Telefone, email, WhatsApp e redes sociais definitivos.
- Há um logótipo oficial além do monograma R/C?
- As referências escolhidas agradam? Há outras preferidas?
