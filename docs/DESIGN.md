# Design: Comprovante Falso

Identidade: balcão de loja e papel de comprovante. Fundo kraft, verde
caixa, laranja de carimbo de conferência, amarelo de recibo. Nenhuma
paleta de outro projeto, nenhuma paleta Armadaine.

## Tokens (src/index.css)

| Token | Valor | Uso |
| --- | --- | --- |
| --fundo | #f4efe2 | fundo da página |
| --verde | #14532d | ação principal, extrato conferido |
| --verde-escuro | #0d3b1f | título e ênfase |
| --carimbo | #c2410c | abas, aparelho, carimbo |
| --carimbo-escuro | #7c2d12 | texto de destaque |
| --recibo | #eab308 | foco e detalhes |
| --tinta | #2b2118 | texto principal |

Tipografia auto-hospedada, só subconjunto latino: Fraunces Variable nos
títulos e Archivo Variable no texto. O comprovante simulado é um papel
com borda tracejada e o extrato é uma faixa verde de conferência: o
olho compara os dois antes de decidir. Contraste conferido no gate axe
(zero critical/serious nos 3 viewports). Estados completos: início,
carregando (skeleton do aparelho, dos balões e das 3 opções com alturas
fixas e spinner, `aria-busy`, sem layout shift; quem prefere movimento
reduzido entra direto, sem espera nem animação), jogando, retorno
certo/errado, pausa, fim, vazio (recordes), hover, focus visível e
active. `prefers-reduced-motion` respeitado. Baselines versionadas em
`tests/visual/baselines/` e olhadas no nascimento: sem sobreposição,
corte ou overflow nos 3 viewports.
