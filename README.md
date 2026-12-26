# Aphidex Web

This repository contains only the public Aphidex website. The Flutter application lives in [ByteShark-dev/aphidex](https://github.com/ByteShark-dev/aphidex).

- Official URL: `https://aphidex.byteshark.app/`
- Legacy URLs are retained for existing links.

## Stack

- Vite
- Tailwind CSS
- Vanilla JavaScript modules

## Install

```bash
npm ci
```

## Run locally

```bash
npm run dev
```

## Build

```bash
npm run build
```

The production files are written to `dist/`.

## Deployment

Pushing `main` runs `.github/workflows/deploy-pages.yml`, builds `dist/`, and publishes it through GitHub Pages. In the repository settings, select **GitHub Actions** as the Pages source.

## Central URL configuration

`src/config/site.js` is the single source for `siteConfig.seo.siteUrl`. Canonical URLs, Open Graph, Twitter cards, JSON-LD, `robots.txt`, and `sitemap.xml` derive from it during the build. The canonical product domain is `https://aphidex.byteshark.app/`.

## Project structure

- `index.html`: landing page entry
- `privacy/index.html`: privacy policy page
- `src/config/site.js`: editable copy, links, metrics and screenshot metadata
- `public/app-ads.txt`: ad inventory authorization for the companion domain

## Content updates

The following values are intentionally easy to edit from `src/config/site.js`:

- Google Play and App Store URLs
- Hero copy
- Feature cards
- Metrics
- Screenshot captions
- Supported languages list
- Legal note
- Privacy page text

## Notes

- The project uses relative paths so it works at the repository root, `/privacy/`, and under the GitHub Pages project path.
- Review the privacy copy before using it as a final store policy if the app data flows change.

## Ayuda técnica y apoyo

Las rutas estáticas `/soporte/` y `/apoyo/` ofrecen ayuda técnica y apoyo comunitario voluntario, respectivamente. La primera enlaza a incidencias, repositorio y correo. La segunda incluye el enlace a Ko-fi y los canales técnicos. La configuración de pagos se administra fuera del sitio.

Ejecuta `npm test` para compilar y comprobar las rutas, las traducciones y los metadatos. La publicación y la actualización del sitio corporativo requieren la revisión del propietario.
