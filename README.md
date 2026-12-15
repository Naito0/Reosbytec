# Reosbytec

Aplicación web informativa de **Reosbytec**, servicio técnico de línea blanca y pequeños electrodomésticos en Loja, Ecuador.

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Inicio: carátula, video de presentación, qué es la línea blanca y marcas |
| `servicios.html` | Servicios con foto, descripción y precio, por categoría, y fallas comunes |
| `historia.html` | Historia del negocio con la foto de la dueña |
| `promociones.html` | Promociones vigentes |
| `opiniones.html` | Opiniones de clientes (nombre, foto y comentario) |
| `consejos.html` | Consejos de mantenimiento cargados desde la API JSON |
| `contacto.html` | Teléfono, WhatsApp, dirección, horario y mapa de Google Maps |

## API (JSON)

- `api/consejos.json`: datos de los consejos de mantenimiento.
- `js/api.js`: único archivo de JavaScript; lee el JSON con `fetch` y muestra las tarjetas con filtros por equipo.

> Para probar la API en la computadora hay que abrir la página con un servidor (por ejemplo **Live Server** en VS Code). Con doble clic el navegador bloquea la lectura del JSON.

## Diseño

Todo el diseño está en `Estilos.css` (HTML sin estilos en línea). El menú de celular funciona solo con CSS.
