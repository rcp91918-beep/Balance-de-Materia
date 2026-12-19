# TermoBalance · Versión 1

Programa para balances de materia y energía, diagramas de proceso, tablas de vapor, ecuación de Antoine y tuberías. Funciona en el navegador y se puede instalar como app (PWA).

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página principal |
| `style.css` | Estilos |
| `version.js` | **Único lugar donde está el número de versión** |
| `app.js` | Cálculo de entalpías, tablas, Antoine, favoritos |
| `diagrama.js` | Simulador de diagramas (menú, paleta, bloques, tubos) |
| `tuberias.js` | Módulo de tuberías |
| `motor.js`, `efectos.js` | Motor de cálculo y evaporadores de efectos múltiples |
| `datos.js` | Datos de compuestos y tablas |
| `sw-entalpias.js` | Service worker (funciona sin internet y se actualiza solo) |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Instalación como app |

Todos los archivos van juntos en la misma carpeta (la raíz del repositorio).

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube **todos** los archivos de esta carpeta a la raíz (Add file → Upload files).
3. En Settings → Pages, elige "Deploy from a branch", rama `main`, carpeta `/ (root)`.
4. La página queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Publicar una actualización

1. Cambia el número en `version.js` (por ejemplo `'2'`).
2. Sube los archivos modificados al repositorio.
3. Los equipos que ya tienen la app la actualizan al abrirla con internet (puede hacer falta abrirla dos veces).

Si agregas un archivo nuevo a la app, añádelo también a la lista `A` de `sw-entalpias.js` y como `<script>` en `index.html`.

## Archivos de simulación

Se guardan como `nombre.termo.json`. El campo `version: 1` dentro del archivo es la versión del formato y no tiene que ver con la versión del programa.
