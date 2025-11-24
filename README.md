# Campeonato — Brawl Stars style (Supercell-inspired)

Esta é uma versão **estática** (HTML/CSS/JS) do teu site de campeonato com design inspirado no site de eventos da Supercell / Brawl Stars.
Inclui:
- Páginas: `index.html`, `predictions.html`, `leaderboard.html`, `rewards.html`, `rules.html`, `admin.html`
- `styles.css` — design Brawl Stars-like (azul/roxo gradient, cards, animações)
- `app.js` — lógica: apostas, recompensas, armazenamento em localStorage
- `admin.js` — painel admin para adicionar partidas/recompensas/ajustar moedas e gemas
- GitHub Actions workflow para publicar via `gh-pages` branch (configurar token)

## Como publicar no GitHub Pages (passo-a-passo)

1. Cria um repositório público chamado `campeonato` em https://github.com/new
2. Extrai o conteúdo deste ZIP e faz `git init` + `git add .` + `git commit -m "initial"`
3. Liga ao teu repositório remoto e `git push origin main`
4. Opcional: ativa GitHub Pages em Settings -> Pages (ou usa o workflow incluido)
5. Se quiseres deploy automático para `gh-pages`, cria um Personal Access Token (PAT) com `public_repo` e adiciona-o como `GH_PAGES_TOKEN` nas Secrets do repositório. O workflow `.github/workflows/gh-pages.yml` cuidará do deploy.

## Resetar dados locais
Os dados do site (moedas, gemas, partidas, recompensas) são guardados em `localStorage` sob a chave `brawl_camp_v1`.
Para resetar: abrir DevTools → Application → Local Storage → remover `brawl_camp_v1`.

Se precisares, eu preparo um `git` script pronto ou faço os commits por ti — diz-me se queres que eu gere o comando `gh`/`git` com instruções detalhadas.
