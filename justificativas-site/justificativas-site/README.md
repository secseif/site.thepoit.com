# Justificativas Digitais · Página de apresentação (site)

Site de vendas, **separado do sistema**: é o que as empresas encontram no Google e nos anúncios.
O sistema (painel, app das empresas, plataforma) continua no outro projeto.

```
Site (este projeto)                     Sistema (projeto "justificativas")
justificativasdigitais.com.br   ──►     app.justificativasdigitais.com.br
 • apresentação, perguntas, PDF          • /painel (gestão)   • /e/empresa (colaboradores)
 • formulário "piloto grátis"  ──POST──► • /api/contato → grava em /plataforma › Contatos
 • botões "Entrar"             ──link──► • /plataforma (você: empresas, chamados, contatos)
```

## Publicar (uma vez)

1. **GitHub:** crie um repositório novo (ex.: `justificativas-site`) e envie o conteúdo desta pasta.
2. **Vercel:** *Add New › Project* › importe esse repositório › *Deploy* (a Vercel reconhece Next.js sozinha).
3. **Variáveis** (Settings › Environment Variables), copiando de `.env.example`:
   `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SISTEMA_URL`, `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_EMAIL_CONTATO` → *Redeploy*.
4. **No projeto do SISTEMA** (Vercel), crie a variável `SITE_URL` com o endereço do site (ex.: `https://justificativas-site.vercel.app`) e faça *Redeploy*.
   Sem isso o navegador bloqueia o formulário (o sistema só aceita contatos vindos do seu site).
5. Teste: envie o formulário do site e veja o contato em `SISTEMA/plataforma › Contatos da página`.

## Domínio (quando comprar)
- Site no domínio principal: `justificativasdigitais.com.br` → projeto do site (Vercel › Settings › Domains).
- Sistema num subdomínio: `app.justificativasdigitais.com.br` → projeto do sistema.
- Atualize `NEXT_PUBLIC_SITE_URL`/`NEXT_PUBLIC_SISTEMA_URL` aqui e `SITE_URL`/`NEXT_PUBLIC_APP_URL` no sistema.
- Cadastre o site no Google Search Console e envie `/sitemap.xml`.

## Editar
- Textos e seções: `app/page.tsx`; perguntas: `components/landing/faq.ts`; estilo: `app/landing.css`.
- Imagens das telas: `public/landing/`; logomarca: `public/marca/`; imagem de compartilhamento: `public/og.png`.
- PDF: substitua `public/justificativas-digitais-apresentacao.pdf` mantendo o nome.
