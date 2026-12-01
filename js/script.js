/*constantes*/

const buscador = document.getElementById("buscador");
const opiniones = document.querySelectorAll(".opinion");
const sinResultados = document.getElementById("sin-resultados");



/*codigo del buscador*/

if (buscador && sinResultados) {
buscador.addEventListener("input",() => {
    const texto = buscador.value.toLowerCase().trim();
    let encontrados = 0;


    opiniones.forEach(o => {
        const contenido = o.textContent.toLowerCase();
        const coincide = contenido.includes(texto);
        o.style.display = contenido.includes(texto) ? "" : "none";
        if (coincide) {
            encontrados++;
        }
    })
    sinResultados.classList.toggle("d-none", encontrados > 0);
} )
}
/* MOSTRAR Y OCULTAR CONTENIDO */

const boton = document.getElementById("botonHistoria");
const contenido = document.getElementById("masHistoria");

if (boton && contenido) {
boton.addEventListener("click", function() {
    const mostrar = contenido.style.display === "none";
    contenido.style.display = mostrar ? "block" : "none";
    boton.textContent = mostrar ? "Ver menos" : "Ver más";
    boton.setAttribute("aria-expanded", String(mostrar));
});
}
/* MODO CLARO */

const claveModo = "gravity-falls-modo";
const switchModo = document.getElementById("flexSwitchCheckDefault");
let modoClaro = false;

try {
    modoClaro = localStorage.getItem(claveModo) === "claro";
} catch (error) {
    console.error("No se pudo recuperar el modo de color guardado.", error);
}

function aplicarModoClaro(activar) {
    document.body.classList.toggle("modo-claro", activar);

    if (switchModo) {
        switchModo.checked = activar;
    }
}

aplicarModoClaro(modoClaro);

if (switchModo) {
    switchModo.addEventListener("change", function() {
        aplicarModoClaro(switchModo.checked);

        try {
            localStorage.setItem(claveModo, switchModo.checked ? "claro" : "oscuro");
        } catch (error) {
            console.error("No se pudo guardar el modo de color.", error);
            alert("El tema cambió, pero no se pudo guardar la preferencia en este navegador.");
        }
    });
}

window.addEventListener("storage", function(evento) {
    if (evento.key === claveModo) {
        aplicarModoClaro(evento.newValue === "claro");
    }
});


/* PAGINAS DE LIBRO */
const libroElemento = document.getElementById('miLibro');

if (libroElemento) {
    // 1. Calculamos el alto exacto disponible debajo del navbar (aprox 115px)
    const altoDisponible = window.innerHeight - 115;
    
    // 2. Como cada hoja tiene proporción 0.71 (400 / 560), calculamos el ancho máximo exacto
    // para que el alto NUNCA supere los píxeles disponibles
    const anchoMaxHoja = Math.floor(altoDisponible * 0.71);

    const pageFlip = new St.PageFlip(libroElemento, {
        width: 400,
        height: 560,
        size: 'stretch',
        minWidth: 250,
        maxWidth: anchoMaxHoja,  // <--- ESTE ES EL TOPE REAL QUE USA LA LIBRERÍA
        minHeight: 350,
        maxHeight: altoDisponible,
        showCover: false,
        usePortrait: true,       // 2 hojas en PC/tablet, 1 hoja en celular
        maxShadowOpacity: 0.5
    });

    pageFlip.loadFromHTML(document.querySelectorAll('#miLibro .pagina'));
}




