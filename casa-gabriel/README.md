# Prototipo Casa Gabriel (React)

## Verlo
- Sin instalar nada: abre `vista-previa.html` con doble clic (es una copia fija; no cambia al editar).
- Para editar: instala Node.js y en esta carpeta corre `npm install` y después `npm run dev`.

## Dónde mover cosas
| Quiero cambiar... | Archivo |
|---|---|
| Textos, fotos, enlaces, menú | `src/contenido.js` |
| Colores, tamaños, espacios | `src/estilos.css` |
| Orden de secciones | `src/paginas/*.jsx` |
| Menú y pie de página | `src/componentes/Estructura.jsx` |
| Carrusel, testimonios, accesos | `src/componentes/Bloques.jsx` |

## Pendientes
- Las fotos son exportaciones de Figma a tamaño de diseño; para publicar usa los originales en `src/assets/`.
- Videos, requisitos de voluntariado y "Más información" no tienen destino todavía.
- Nombres y textos de los perfiles sin completar.
