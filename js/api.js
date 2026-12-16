/* =========================================================
   REOSBYTEC - Consumo de la API (archivo JSON)
   Este es el único archivo de JavaScript de la página.
   Hace 3 cosas:
     1. Pide los datos a la API (api/consejos.json) con fetch.
     2. Crea una tarjeta por cada consejo.
     3. Crea botones para filtrar los consejos por equipo.
   ========================================================= */

// Dirección de la API (el archivo JSON está en la carpeta "api")
const URL_API = 'api/consejos.json';

// Los dos lugares del HTML donde vamos a dibujar cosas
const contenedor = document.getElementById('consejos');
const filtros = document.getElementById('filtros');

// Aquí guardamos todos los consejos cuando lleguen de la API
let todosLosConsejos = [];


// ---------- 1. Pedir los datos a la API ----------
fetch(URL_API)
    .then(function (respuesta) {
        // Si la API no respondió bien (por ejemplo, error 404), avisamos
        if (!respuesta.ok) {
            throw new Error('La API respondió con error ' + respuesta.status);
        }
        return respuesta.json();          // convierte el texto JSON en un objeto
    })
    .then(function (datos) {
        todosLosConsejos = datos.consejos; // la lista que viene dentro del JSON
        crearFiltros(todosLosConsejos);
        mostrarConsejos(todosLosConsejos);
    })
    .catch(function (error) {
        // Si algo falla, mostramos un mensaje en lugar de dejar la página vacía
        console.error(error);
        contenedor.innerHTML =
            '<p class="error-api">No se pudieron cargar los consejos. ' +
            'Si abriste el archivo con doble clic, usa Live Server en VS Code ' +
            'o el enlace publicado en GitHub Pages.</p>';
    });


// ---------- 2. Dibujar las tarjetas ----------
function mostrarConsejos(lista) {
    contenedor.innerHTML = '';            // borra lo que había antes

    lista.forEach(function (c) {
        const tarjeta = document.createElement('article');
        tarjeta.className = 'consejo';
        // c.imagen trae la ruta de la imagen: una foto real (.jpg) o un ícono (.svg)
        tarjeta.innerHTML =
            '<div class="consejo-foto"><img src="' + c.imagen + '" alt="' + c.equipo + '" loading="lazy"></div>' +
            '<div class="consejo-cuerpo">' +
                '<span class="consejo-equipo">' + c.equipo + '</span>' +
                '<h3>' + c.titulo + '</h3>' +
                '<p>' + c.consejo + '</p>' +
                '<span class="consejo-frecuencia">' + c.frecuencia + '</span>' +
            '</div>';
        contenedor.appendChild(tarjeta);
    });
}


// ---------- 3. Botones para filtrar por equipo ----------
function crearFiltros(lista) {
    // Sacamos los nombres de los equipos sin repetir
    const equipos = [];
    lista.forEach(function (c) {
        if (!equipos.includes(c.equipo)) {
            equipos.push(c.equipo);
        }
    });

    // Un botón "Todos" y uno por cada equipo
    ['Todos'].concat(equipos).forEach(function (nombre) {
        const boton = document.createElement('button');
        boton.type = 'button';
        boton.className = 'filtro';
        boton.textContent = nombre;
        if (nombre === 'Todos') {
            boton.classList.add('activo');
        }

        boton.addEventListener('click', function () {
            // Marca solo este botón como activo
            document.querySelectorAll('.filtro').forEach(function (b) {
                b.classList.remove('activo');
            });
            boton.classList.add('activo');

            // Muestra todos o solo los del equipo elegido
            if (nombre === 'Todos') {
                mostrarConsejos(todosLosConsejos);
            } else {
                mostrarConsejos(todosLosConsejos.filter(function (c) {
                    return c.equipo === nombre;
                }));
            }
        });

        filtros.appendChild(boton);
    });
}
