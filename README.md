# Izan Brand Web

MVP web de marca con Next.js + Sanity.

## Stack
- Next.js (App Router + TypeScript)
- Tailwind CSS
- Sanity CMS
- SEO técnico (metadata, sitemap, robots)
- Tracking de eventos (Plausible-ready)
- Vercel (deploy)

## Estructura
- `apps/web`: frontend + API routes
- `packages/cms`: schemas de Sanity

## Arranque rápido
1. `cp .env.example .env`
2. `npm install`
3. `npm run dev`

## Integraciones
- **Plausible**: define `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` para cargar script y eventos.
- **Resend**: define `RESEND_API_KEY`, `CONTACT_TO_EMAIL` y `FROM_EMAIL` para envío real del formulario.
- **Sanity**: `SANITY_PROJECT_ID=hubt35r4`, `SANITY_DATASET=production`.

## Deploy Vercel
1. Importa repo en Vercel
2. Añade variables de entorno del `.env`
3. Deploy (framework Next.js detectado automáticamente)

## Páginas MVP
- /
- /servicios
- /casos
- /sobre-mi
- /contacto
