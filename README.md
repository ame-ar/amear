# ameAr Climatização

Site institucional estático da ameAr Climatização, com a página inicial e quatro páginas individuais de serviços.

## Desenvolvimento e build

Requisitos: Node.js 22.12 ou superior e npm 10.9.9.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

O comando `npm run build` compila as cinco páginas HTML com Vite, transforma e inclui CSS, JavaScript e imagens locais referenciadas no HTML, preserva toda a pasta `assets/` na saída e copia `robots.txt`, `sitemap.xml` e `manus-routes.json` para `dist/`.

## Deploy na Vercel

Importe a raiz deste repositório e use:

- **Framework Preset:** Vite
- **Root Directory:** `./` (raiz do repositório)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm ci`

O Vite está fixado em `package-lock.json`. A configuração inclui as páginas de serviço como entradas de build para preservar `/servicos/<slug>/` e os caminhos absolutos de recursos.
