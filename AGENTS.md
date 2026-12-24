# AGENTS.md

Instruções para agentes de IA que trabalham neste repositório.

## Sobre o projeto

Repositório do curso [curso.dev](https://curso.dev), com o objetivo de implementar um clone do [TabNews](https://www.tabnews.com.br) usando agentes de IA.

## Stack

- **Next.js** com App Router
- **React**
- **PostgreSQL 19.0** local via Docker Compose (`infra/compose.yaml`), com credenciais em `.env.development`
- JavaScript (sem TypeScript), CSS puro (sem Tailwind ou outras bibliotecas)

As versões das dependências são fixadas exatamente (`npm install --save-exact`), sem `^`.

## Comandos

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento em http://localhost:3000
npm run build   # build de produção
npm run start   # servidor de produção (precisa do build antes)
npm run services:up    # sobe o Postgres local no Docker (infra/compose.yaml)
npm run services:stop  # para o container do Postgres
npm run services:down  # remove o container do Postgres
npm test        # sobe o Postgres, faz o build, sobe o servidor, roda os testes (Vitest) e desliga o servidor
```

## Convenções

- Manter o código **o mais simples possível**, com o mínimo necessário, seguindo as convenções modernas do Next.js.
- Textos da interface, nomes de variáveis/funções e mensagens de commit em **português (pt-BR)**.
- Usar Server Components por padrão; `"use client"` só onde há interatividade.
- Cores ficam como variáveis CSS em `:root` no `app/globals.css`; reutilize-as em vez de valores fixos.

## Testes

- **Toda rota precisa de um teste E2E** em `tests/`, que faz requisições HTTP ao servidor de verdade (`next start`) conectado ao banco de verdade (Postgres no Docker). Não usar mocks do servidor nem do banco.

## Git

- A branch principal é `main`, com remoto em https://github.com/RodGondin/clone-tabnews-ia.
- Mensagens de commit em pt-BR, no imperativo.
- Seguir o **GitHub Flow**: nunca commitar direto na `main`; toda mudança passa por uma branch e um pull request.
- Criar a branch sempre a partir da `main` atualizada (`git switch main && git pull` antes de `git switch -c <branch>`).
- Depois do merge, apagar a branch local e a remota.
