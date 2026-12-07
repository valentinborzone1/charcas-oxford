# Charcas Oxford — sitio con panel de edición (Astro + Keystatic)

## Qué se puede editar sin tocar código
Entrando a `/keystatic` (por ejemplo `charcas.co.uk/keystatic` cuando el sitio esté publicado):

- **Menu products**: nombre, categoría (Alfajores / Cakes / Pastries), precio, descripción, peso y unidades, alérgenos, refrigeración, opciones, extra opcional y foto.
- **Markets (Where calendar)**: fecha, horario, nombre del market y dirección. Cada fecha cargada aparece sola en el calendario de Where.
- **Blog posts**: título, fecha, resumen, foto de portada y el texto de la nota. Las notas aparecen en la sección Blog.

## Probarlo en la computadora
Doble clic en `iniciar-editor.bat`. Se abre el panel en http://localhost:4321/keystatic y el sitio en http://localhost:4321.
Los cambios se guardan como archivos dentro de `src/content` y `public/images`.

## Publicado en Netlify
El sitio está en https://charcas-oxford.netlify.app y el panel en /keystatic. Necesita en Netlify las variables KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET, KEYSTATIC_SECRET y PUBLIC_KEYSTATIC_GITHUB_APP_SLUG. Los pasos originales de publicación:
1. Subir esta carpeta a un repositorio de GitHub.
2. En `keystatic.config.ts` cambiar `storage: { kind: 'local' }` por `storage: { kind: 'github', repo: 'USUARIO/REPO' }`.
3. Publicar el repositorio en Netlify (plan gratuito). El adaptador de Netlify ya está configurado para el build (`npm run build`).
4. Configurar en Netlify las variables que Keystatic indica la primera vez que se abre `/keystatic` en el sitio publicado.
5. Rocío entra a `/keystatic`, inicia sesión con GitHub y edita. Al guardar, el sitio se vuelve a publicar solo.

## Estructura
- `src/pages`: páginas del sitio (home, about, where, menu, contact, blog).
- `src/layouts/Layout.astro`: logo, menú y pie, compartidos.
- `public/css/style.css`: estilos (los mismos del prototipo).
- `keystatic.config.ts`: define qué campos tiene el panel.