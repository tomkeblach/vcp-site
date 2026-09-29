# Stamm Hasalaha – Onepager

Einfache, moderne Pfadfinder-Website für den VCP Haßloch. React + Tailwind + Framer Motion. Kein Backend.

## Lokal starten

```bash
npm install
npm run dev
```

## Kontaktformular (Vercel)

1. Kostenlosen Key auf [web3forms.com](https://web3forms.com) holen (Ziel-Mail z. B. `hallo@pfadfinder-hassloch.de`)
2. In Vercel → Project → Settings → Environment Variables:
   - `VITE_WEB3FORMS_ACCESS_KEY` = dein Key
   - optional `VITE_CONTACT_EMAIL`
3. Redeploy

Ohne Key öffnet das Formular als Fallback `mailto:`.

## Deploy auf Vercel

Repo verbinden oder:

```bash
npx vercel
```

Root-Directory: `vcp-site` (falls Monorepo).
