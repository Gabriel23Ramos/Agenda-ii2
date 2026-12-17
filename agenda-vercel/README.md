# Agenda de Alunos (com contas e servidor)

Site para professores gerenciarem alunos, agenda semanal, reposições, diário de aulas e recebimentos.
Cada pessoa cria a própria conta e só vê os próprios dados. Funciona no computador e no celular
(layout responsivo, e dá para "Adicionar à tela inicial" como um aplicativo).

## Rodar no seu computador

Precisa do Node.js 20 ou mais novo.

```bash
npm install
npm start
```

Abra http://localhost:3000, toque em **Criar conta** e pronto. Os dados ficam em `data/agenda.db` (SQLite).

## Configuração (variáveis de ambiente)

| Variável | Padrão | Para que serve |
|---|---|---|
| `PORT` | `3000` | Porta do servidor |
| `DATA_DIR` | `./data` | Pasta do banco de dados. **Precisa ser um disco persistente.** |
| `COOKIE_SECURE` | vazio | Use `true` quando o site estiver em HTTPS (quase sempre, na internet) |
| `TRUST_PROXY` | vazio | Use `true` quando houver proxy na frente (Render, Fly, Railway, nginx...), para o limite de tentativas enxergar o IP real |
| `ALLOW_SIGNUP` | `true` | `false` fecha novos cadastros |
| `INVITE_CODE` | vazio | Se definido, só cria conta quem souber o código |

Dica: para um site só seu e de colegas, defina um `INVITE_CODE`.

## Publicar na Vercel

1. Em https://turso.tech crie um banco e copie a **URL** (`libsql://...`) e um **token**.
2. Na Vercel, em **Settings > Environment Variables**, defina `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` e, se quiser, `INVITE_CODE`.
3. Faça um **Redeploy**.

O backup do banco é feito pelo Turso. Cada usuário também pode baixar os próprios dados no site.
Para redefinir uma senha, rode o script abaixo com as duas variáveis do Turso definidas.

## Publicar em outro lugar

Sem `TURSO_DATABASE_URL`, o site usa um arquivo SQLite em `DATA_DIR`, que precisa ficar em disco persistente.

Com Docker:

```bash
docker build -t agenda-alunos .
docker run -d -p 3000:3000 -v agenda-dados:/data \
  -e COOKIE_SECURE=true -e TRUST_PROXY=true -e INVITE_CODE=troque-este-codigo agenda-alunos
```

## Backup

Copie o arquivo `agenda.db` (com o servidor parado, ou use `sqlite3 agenda.db ".backup copia.db"`).
Cada usuário também pode baixar os próprios dados em **Backup e transferência de dados**.

## Esqueci a senha

Não há envio de e-mail. Quem administra o servidor redefine pela linha de comando:

```bash
node scripts/reset-password.js pessoa@email.com NovaSenha123
```

## Trazer os dados do site antigo

No site antigo: **Backup e transferência de dados > Baixar backup**. No novo, entre na conta e use
**Backup e transferência de dados > Trazer dados**. Se o navegador ainda tiver dados do site antigo
no mesmo endereço, aparece um aviso para importá-los.

## Segurança, em resumo

Senhas com scrypt; sessão em cookie HttpOnly (30 dias) guardada como hash; limite de tentativas de login;
proteção contra CSRF (JSON + checagem de origem); cabeçalhos CSP; cada consulta é filtrada pelo usuário da sessão.

## Testes

```bash
npm test          # API: contas, isolamento entre usuários, limites
npm run test:e2e  # navegador (Playwright), inclui celular
```
