# Finanças 2027

App (PWA) de receitas e despesas de 2027. Fica instalado no celular e no computador e abre sem internet.

- `index.html`: o app inteiro (telas, cálculos, fila de lançamentos feitos sem internet).
- `sw.js`: guarda o app no aparelho para abrir offline.
- `manifest.webmanifest`: nome, ícone e atalho "Lançar" para instalar.

Os dados não ficam aqui: ficam na planilha Google "Finanças 2027". O app fala com ela por uma ponte do Apps Script
que só aceita pedidos vindos deste endereço e roda como a pessoa logada no Google.
