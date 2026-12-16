# Reosbytec

Aplicación web informativa de **Reosbytec**, servicio técnico de línea blanca y pequeños electrodomésticos en Loja, Ecuador.

## Páginas

| Página | Contenido |
|---|---|
| `index.html` | Inicio: carátula, video de presentación, qué es la línea blanca y marcas |
| `servicios.html` | Servicios por categoría (incluye instalación, repuestos y atención a domicilio) y fallas comunes |
| `cobertura.html` | Zonas que visitan los técnicos y su frecuencia |
| `historia.html` | Cómo nació, objetivos, misión, valores y la administradora |
| `consejos.html` | Consejos de mantenimiento cargados desde la API JSON |
| `contacto.html` | Teléfono, WhatsApp, dirección, horario y mapa de Google Maps |

## API (JSON)

- `api/consejos.json`: datos de los consejos de mantenimiento.
- `js/api.js`: único archivo de JavaScript; lee el JSON con `fetch` y muestra las tarjetas con filtros por equipo.

> Para probar la API en la computadora hay que abrir la página con un servidor (por ejemplo **Live Server** en VS Code). Con doble clic el navegador bloquea la lectura del JSON.

## Diseño

Todo el diseño está en la carpeta `css/` (HTML sin estilos en línea): `general.css` tiene lo que comparten todas las páginas y cada página tiene su propio archivo (`inicio.css`, `servicios.css`, etc.). El menú de celular funciona solo con CSS.

## Imágenes

Las fotos de `img/servicios/` y `img/consejos/` son fotos reales de trabajos de Reosbytec (no son de internet). Los íconos de `img/iconos/` fueron dibujados para este proyecto.
