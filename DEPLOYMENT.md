# Despliegue

La app es estática: genera `dist/` con `npm run build`.

## Vercel

1. Importa el repositorio.
2. Framework: **Vite**. Build: `npm run build`. Output: `dist`.
3. Despliega. Las rutas SPA se resuelven automáticamente.

## Netlify

1. Build command: `npm run build`.
2. Publish directory: `dist`.
3. Añade en `public/_redirects`:

```
/*  /index.html  200
```

## GitHub Pages

1. Sube el repositorio y activa Pages desde *Settings → Pages → GitHub Actions*.
2. Añade un workflow con `actions/upload-pages-artifact` apuntando a `dist` y `actions/deploy-pages`.
3. Copia `dist/index.html` a `dist/404.html` después del build para que las rutas directas funcionen:

```json
"build": "vite build && cp dist/index.html dist/404.html"
```

4. Si publicas bajo un subdirectorio, configura `base` en `vite.config.js` con el nombre del repositorio.

## Comprobación local de la build

```bash
npm run build
npm run preview
```

Comprueba que `/builder`, `/examples` y `/history` cargan al abrirlos directamente.
