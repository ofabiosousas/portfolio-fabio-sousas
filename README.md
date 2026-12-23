# Portfólio — Fábio Sousas

Site de portfólio profissional, minimalista e cinematográfico desenvolvido em HTML5, CSS3 e JavaScript puro — pronto para publicação direta no **GitHub Pages** sem etapa de build.

## Estrutura do Projeto

```text
fabio-sousas-portfolio/
├── index.html          # Estrutura semântica completa
├── .nojekyll           # Garante publicação direta no GitHub Pages
├── css/
│   └── styles.css      # Estética cinematográfica (#0B0D10, #F5F5F7, #00AE75)
├── js/
│   ├── projects.js     # Contatos (WhatsApp/Instagram) e lista de projetos
│   └── main.js         # Filtros de categoria, modal interativo e animações
└── assets/             # Imagens e vídeos locais do portfólio
```

## Como Personalizar

1. **WhatsApp e Instagram:** edite o objeto `window.SITE_CONFIG` no topo de `js/projects.js`.
2. **Projetos, Imagens e Vídeos:**
   - Coloque suas fotos (`.jpg`, `.png`, `.webp`) ou vídeos (`.mp4`) dentro da pasta `./assets/`.
   - Adicione ou edite itens no array `window.PORTFOLIO_PROJECTS` em `js/projects.js`.
   - Para exibir um vídeo no modal, adicione `{ type: "video", src: "./assets/meu-reel.mp4", poster: "./assets/capa.jpg" }` no array `media` do projeto.
   - Para exibir um botão de link externo no modal, preencha `externalUrl` e `externalLabel`. Deixe `externalUrl: ""` para ocultar o botão automaticamente.

## Como Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `portfolio` ou `fabiosousas.github.io`).
2. Envie todos os arquivos desta pasta para a branch `main`.
3. No GitHub, acesse **Settings → Pages → Build and deployment → Source: Deploy from a branch** e selecione `main` / `/ (root)`.
4. Em poucos instantes o site estará no ar.
