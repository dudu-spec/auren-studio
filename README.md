# AUREN — Site do estúdio

Site institucional bilíngue (PT/EN) para uma agência de desenvolvimento digital.
Estética premium: preto profundo, dourado, tipografia serifada (Cormorant Garamond)
e sans geométrica (Inter). Construído com **Next.js 16**, **React 19** e **Tailwind CSS 4**.

> **AUREN** é um nome provisório. Todo o branding (nome, logo, cores, textos) é
> centralizado e fácil de trocar — veja “O que personalizar” abaixo.

---

## Como rodar

Requisitos: Node.js 20+ (recomendado 22+) e npm.

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Para gerar a versão de produção:

```bash
npm run build
npm start
```

---

## Páginas

| Rota         | Conteúdo                                                        |
| ------------ | --------------------------------------------------------------- |
| `/`          | Home: hero, serviços, projetos, processo, depoimento, CTA        |
| `/servicos`  | Detalhamento dos 3 serviços, processo e FAQ                      |
| `/portfolio` | Projetos com filtro por tipo                                     |
| `/sobre`     | Manifesto, valores, números, processo e stack                    |
| `/contato`   | Formulário que monta a mensagem no WhatsApp + canais diretos     |

Extras: menu mobile em tela cheia, seletor PT/EN persistente, botão flutuante de
WhatsApp, 404 personalizado, `sitemap.xml` e `robots.txt`.

---

## O que personalizar

### 1. Contato, e-mail e redes — `src/lib/site.ts`

```ts
export const SITE = {
  name: "AUREN",
  fullName: "Auren Studio",
  whatsapp: "5511999999999", // 55 + DDD + número, só dígitos
  whatsappDisplay: "+55 (11) 99999-9999",
  email: "contato@auren.studio",
  instagram: "https://instagram.com",
  linkedin: "https://linkedin.com",
  location: { pt: "...", en: "..." },
  url: "https://auren.studio",
};
```

> ⚠️ **Antes de publicar**, troque o número de WhatsApp e o e-mail de exemplo.
> O botão flutuante, o rodapé, o menu mobile e o formulário usam esses valores.

### 2. Textos, serviços e projetos — `src/lib/content.ts`

Todo o conteúdo PT/EN está em um único arquivo:

- `pt` e `en` — dicionários com o mesmo formato (o TypeScript valida).
- `servicesPage.services` — os três serviços e seus diferenciais.
- `workPage.projects` — cases (nome, setor, tipo, ano, paleta do card).
- `servicesPage.faq` — perguntas frequentes.
- `home.stats`, `aboutPage.values`, `aboutPage.stack` — números e listas.

O bloco `PROCESS` define as quatro etapas do processo nos dois idiomas.

#### Projetos reais (screenshots dos sites)

1. Salve o print em `public/portfolio/nome-do-projeto.jpg` (ideal: 1600px de largura).
2. Em `src/lib/content.ts`, adicione os campos ao projeto — nos **dois** idiomas
   (`pt.workPage.projects` e `en.workPage.projects`):

   ```ts
   image: "/portfolio/nome-do-projeto.jpg", // screenshot real
   href: "https://site-do-cliente.com",      // abre o site em nova aba
   ```

3. Sem `image`, o card usa a arte abstrata (`ProjectArt`); sem `href`, o card
   leva para `/portfolio`.

### 3. Identidade visual — `src/app/globals.css`

As cores e fontes ficam no bloco `@theme`:

```css
--color-ink: #08080a;      /* fundo */
--color-gold: #c8a96a;     /* dourado principal */
--color-gold-soft: #e8d8ae;
--color-cream: #f4f1ea;    /* texto */
--font-display: ...;       /* serifada dos títulos */
--font-sans: ...;          /* sans do corpo */
```

As fontes são carregadas em `src/app/layout.tsx` (`Cormorant_Garamond` e `Inter`).
Para trocar o logo, edite `src/components/Logo.tsx` e `src/app/icon.svg` (favicon).

### 4. Metadados e SEO — `src/app/layout.tsx`

Título, descrição, Open Graph e palavras-chave. Cada página também define seu
próprio `metadata` em `src/app/*/page.tsx`.

---

## Estrutura

```
src/
├─ app/
│  ├─ layout.tsx          # fontes, metadata, providers, navbar/footer
│  ├─ page.tsx            # Home
│  ├─ servicos/page.tsx
│  ├─ portfolio/page.tsx
│  ├─ sobre/page.tsx
│  ├─ contato/page.tsx
│  ├─ not-found.tsx       # 404
│  ├─ icon.svg            # favicon
│  ├─ sitemap.ts, robots.ts
│  └─ globals.css         # design tokens + utilitários
├─ components/
│  ├─ home/, services/, portfolio/, about/, contact/   # views por página
│  ├─ Navbar, Footer, Logo, ui (Reveal, SectionHeading, ActionLink)
│  ├─ ProjectCard, ProjectArt, ContactForm, FaqAccordion
│  └─ Icons.tsx
└─ lib/
   ├─ site.ts             # configuração de contato
   ├─ content.ts          # todo o conteúdo PT/EN
   └─ i18n.tsx            # provider de idioma (localStorage)
```

### Como funciona o idioma

O site inicia em português. O seletor `pt / en` no topo (e no menu mobile)
alterna todos os textos e atualiza `<html lang>`. A escolha fica salva em
`localStorage`. O conteúdo em português é renderizado no HTML inicial (bom para SEO).

---

## Deploy

O projeto gera páginas estáticas e funciona em qualquer host Node.

**Vercel (recomendado):**

1. Suba o projeto para um repositório no GitHub.
2. Em [vercel.com](https://vercel.com), importe o repositório.
3. Build: `npm run build` — sem variáveis de ambiente obrigatórias.
4. Configure o domínio em *Settings → Domains*.

**Netlify / Cloudflare Pages:** build `npm run build`, output `.next`
(use o adapter do Next ou o preset oficial da plataforma).

Depois do deploy, atualize `SITE.url` para o domínio final — ele é usado no
`sitemap.xml`, `robots.txt` e nas URLs canônicas.

---

## Segurança e privacidade

- **Headers de segurança** em `next.config.ts`: CSP, `X-Content-Type-Options`,
  `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP e HSTS.
  `X-Powered-By` está desativado.
- **Sem backend, cookies ou analytics**: o formulário só monta a mensagem e abre
  o WhatsApp. Nada é armazenado no site.
- A CSP permite scripts inline porque o Next.js os usa na hidratação. Se um dia
  adicionar analytics/terceiros, libere os domínios em `script-src`/`connect-src`
  — não habilite `unsafe-eval` em produção.
- Todos os links externos usam `rel="noopener noreferrer"`, e o formulário abre
  o WhatsApp com `noopener,noreferrer`.
- Publique sempre com **HTTPS** (o HSTS já está configurado).

---

## Checklist antes de publicar

- [ ] Trocar `whatsapp` e `whatsappDisplay` em `src/lib/site.ts`
- [ ] Trocar `email`, `instagram`, `linkedin` e `url`
- [ ] Confirmar HTTPS e o domínio final (usado no sitemap e nas canônicas)
- [ ] Revisar textos em `src/lib/content.ts` (PT e EN)
- [ ] Substituir os **projetos conceito** do portfólio por cases reais
- [ ] Substituir o **depoimento ilustrativo** por um depoimento real
- [ ] Revisar os números (40+ projetos, 8 anos, 98%, 3 semanas)
- [ ] Ajustar preços/faixas de orçamento do formulário
- [ ] Criar uma imagem Open Graph (1200×630) e referenciá-la em `metadata`
- [ ] Adicionar analytics (Vercel Analytics, GA4 ou Plausible), se desejar

---

## Observações

- Os cards de portfólio são **projetos conceito** (arte gerada em CSS/SVG, sem
  imagens externas) e estão identificados como tal no site.
- O depoimento da home é um exemplo — troque por um cliente real.
- Não há backend: o formulário apenas monta e abre uma conversa no WhatsApp. Nenhum
  dado é armazenado.
- Acessibilidade: navegação por teclado, `aria-*`, foco visível e suporte a
  `prefers-reduced-motion`.
