# RavielDev — Portfólio

Portfólio pessoal em React + Vite, com os três repositórios públicos próprios mais recentemente atualizados no GitHub.

## Executar localmente

```bash
npm install
npm run dev
```

## Gerar build de produção

```bash
npm run build
npm run preview
```

## Como a seção de projetos funciona

- Consulta a API pública do GitHub para o usuário `r4viel`.
- Ignora repositórios fork, arquivados e desativados.
- Ordena os repositórios pela propriedade `pushed_at` (atividade de push mais recente).
- Exibe somente os três primeiros.
- Guarda o resultado no `localStorage` por cinco minutos para reduzir chamadas à API.
- O botão **Atualizar agora** força uma nova consulta.

A atualização é refletida na próxima consulta do site. Um `git push` atualiza o campo `pushed_at` do repositório; não é necessário fazer deploy do portfólio a cada commit, desde que o próprio site esteja publicado.

> Observação: `pushed_at` representa a última atividade enviada ao GitHub no repositório, não necessariamente a data do último commit individual em qualquer branch. A API pública tem limite de requisições; para este uso básico não é necessário token.

## Personalização

- GitHub: `r4viel` em `src/services/github.js`.
- Textos, redes e contato: `src/components/`.
- Imagens: `public/imgs/`.
- Estilos: `src/styles.css`.
