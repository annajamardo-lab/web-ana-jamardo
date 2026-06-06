# Web Ana Jamardo

Página personal de Ana Jamardo con estética Podia (papercraft cálido).

## Desarrollo

```bash
cd web-ana-jamardo
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Producción

```bash
npm run build
npm run preview
```

## Despliegue en Netlify

1. Conecta el repositorio o arrastra la carpeta `web-ana-jamardo` a Netlify.
2. Netlify detectará `netlify.toml` automáticamente:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
3. Tras el despliegue, entra en **Site configuration → Forms** y confirma que aparece el formulario `contacto`.
4. En **Forms → Form notifications** puedes configurar que los mensajes lleguen a `annajamardo@gmail.com`.

El formulario de contacto usa Netlify Forms con protección honeypot anti-spam. Los envíos se gestionan sin backend propio.

## Archivos de contenido

- CV: `public/assets/cv-ana-jamardo.pdf`
- Fotos: `public/assets/`

Para actualizar el CV o las fotos, sustituye los archivos en `public/assets/` manteniendo los mismos nombres, o edita las rutas en los componentes.
