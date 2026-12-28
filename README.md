# Ramos & Cunha — site com base de dados e painel de administração

Next.js 14 (App Router) · TypeScript · Prisma · Postgres · login próprio com sessão assinada (JWT em cookie).

## O que o admin gere (`/admin`)

| Área | O que faz |
|---|---|
| Conteúdo do site | Todos os textos e imagens da página inicial, contactos, rodapé e SEO |
| Serviços | Criar, editar, ordenar, publicar/ocultar e apagar |
| Projectos | Fotografia, categoria, local, ano, destacar na página inicial |
| Pedidos | Pedidos do formulário "Pedir proposta", com estado (Novo, Contactado, Fechado) |
| Utilizadores | Adicionar administradores e alterar palavras-passe |

## Pôr a funcionar em local

```bash
npm install
cp .env.example .env        # preencha DATABASE_URL, AUTH_SECRET, ADMIN_PASSWORD
npx prisma db push          # cria as tabelas
npm run db:seed             # cria o admin e os dados iniciais
npm run dev                 # http://localhost:3000  ·  admin em /admin
```

`AUTH_SECRET`: gere com `openssl rand -base64 32`.

## Publicar na Vercel

1. Crie uma base de dados Postgres. O mais simples: Vercel → **Storage → Create → Neon (Postgres)** e ligue ao projecto. Isto cria a variável `DATABASE_URL`.
2. Envie o código para um repositório no GitHub e importe-o na Vercel (**Add New → Project**).
3. Em **Settings → Environment Variables** defina `DATABASE_URL` (se a integração não o fez) e `AUTH_SECRET`.
4. Para enviar fotografias pelo admin: **Storage → Create → Blob**. A Vercel acrescenta `BLOB_READ_WRITE_TOKEN`. Sem isto, o admin continua a aceitar o URL de uma imagem.
5. Crie as tabelas na base de produção, uma única vez, a partir do seu computador:
   ```bash
   npx vercel env pull .env      # traz o DATABASE_URL de produção
   npx prisma db push
   npm run db:seed               # precisa de ADMIN_PASSWORD no .env
   ```
6. Faça o deploy. O site fica em `https://<projecto>.vercel.app` e o painel em `/admin`.

## Fotografias

Sem fotografia, as secções mostram uma planta de jardim desenhada, sempre a mesma para cada projecto. Pode:
- enviar as imagens em **Admin → Conteúdo / Projectos** (JPG, PNG, WebP ou AVIF, limite de 4 MB cada), ou
- colocá-las em `public/images/` e usar o caminho no campo, por exemplo `/images/hero.jpg`.

Use só fotografias de trabalhos da empresa nos projectos.

## Notas

- Os números da secção "Experiência" e o email/telefone são **valores de exemplo**; corrija-os em Admin → Conteúdo.
- Os passos de "Como trabalhamos" são uma proposta de texto; ajuste-os ao processo real em Admin → Conteúdo.
- O formulário de proposta tem um campo-armadilha contra robôs e aceita até 5 pedidos por hora do mesmo email. Não limita por endereço IP nem avisa por email: para tráfego real, acrescente ambos (por exemplo com a firewall da Vercel e o Resend).
- Defina `NEXT_PUBLIC_SITE_URL` quando tiver domínio próprio. É usado no mapa do site e nas partilhas.
- As decisões de design estão em `DESIGN.md`.
