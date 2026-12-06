# Publicar o site (horizontesantarosa.com)

## Estrutura
- `pt/`, `en/`, `fr/`: uma página por idioma (URLs `/pt/`, `/en/`, `/fr/`, sem `.html`).
- `functions/index.ts`: a raiz `/` abre no idioma do visitante (cookie → idioma do navegador → país → português). Funciona no Cloudflare Pages.
- `src/config.ts`: WhatsApp, email, morada, localização e preços (procure `TODO`).
- `src/i18n/`: textos em `pt.ts`, `en.ts`, `fr.ts`.

## Build
```
npm install
npm run build        # gera a pasta dist/ (domínio por defeito: https://horizontesantarosa.com)
```
Outro domínio: `SITE_URL=https://outro.com npm run build`.

## Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`
- Variável de ambiente (opcional): `SITE_URL=https://horizontesantarosa.com`
- A pasta `functions/` é detetada automaticamente.
- Em Custom domains: `horizontesantarosa.com` e `www.horizontesantarosa.com` (redirecionar `www` para o domínio sem `www`).

## Depois de publicar
1. Abrir `https://horizontesantarosa.com/` com o navegador em PT, EN e FR e confirmar o idioma.
2. Google Search Console: verificar o domínio e enviar `https://horizontesantarosa.com/sitemap.xml`.
3. Criar o Google Business Profile.
