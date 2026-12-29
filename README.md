# Portfólio de James Oliveira

Site pessoal em HTML, CSS e JavaScript puro.

- `index.html`: projetos, experiência, formação, competências e contato
- `apps.html`: menu de aplicativos em tela cheia, em `/apps` (`/apps#respira` abre um app direto)
- Pastas de `/apps`: cada app diz a sua em `data-pasta`, no `apps.html`; a ordem está em `ORDEM`, no `js/apps.js`. Dá para mandar o link de uma pasta: `/apps#estudos`
- `apps.test.mjs`: confere se todo app tem pasta, ícone e tela (`npm test`)
- `curriculo.html`: currículo para ler ou salvar em PDF, em `/curriculo`
- `img/apps/`: ícone (`nome.webp`) e tela real (`nome-tela.webp`) de cada app; trocar quando o visual do app mudar
- `css/apps.css` e `js/apps.js`: visual e busca do menu de aplicativos
- `/apps#sobre` e `/apps#curriculo`: Sobre mim e Currículo abrem em janela, sem sair do menu
- `/apps#documentos` (currículo e certificados) e `/apps#carteira` (Bitcoin e Pix, com QR Code em `img/apps/qr-*.svg`)
- `css/styles.css` e `js/script.js`: visual, modo escuro e menu

Para ver no computador: `npx serve .`
