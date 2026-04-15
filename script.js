document.addEventListener("DOMContentLoaded", function() {

    function actualizarHora() {
        let ahora = new Date();

        let horas = ahora.getHours();
        let minutos = ahora.getMinutes();
        let segundos = ahora.getSeconds();

        let dia = ahora.getDate();
        let mes = ahora.getMonth() + 1; // IMPORTANTE (+1)
        let anio = ahora.getFullYear();

        // Formato 00
        horas = horas < 10 ? "0" + horas : horas;
        minutos = minutos < 10 ? "0" + minutos : minutos;
        segundos = segundos < 10 ? "0" + segundos : segundos;
        dia = dia < 10 ? "0" + dia : dia;
        mes = mes < 10 ? "0" + mes : mes;

        let fechaHora = dia + "/" + mes + "/" + anio + " - " + horas + ":" + minutos + ":" + segundos;

        document.getElementById("fecha-hora").textContent = fechaHora;
    }

    actualizarHora();
    setInterval(actualizarHora, 1000);

});

function agregarArticulo() {
    let titulo = document.getElementById("titulo").value;
    let contenido = document.getElementById("contenido").value;

    if (titulo === "" || contenido === "") {
        alert("Completa todos los campos");
        return;
    }

    let contenedor = document.getElementById("lista-articulos");

    let nuevoArticulo = document.createElement("div");

    nuevoArticulo.innerHTML = `
        <h4>${titulo}</h4>
        <p>${contenido}</p>
        <hr>
    `;

    contenedor.appendChild(nuevoArticulo);

    // limpiar campos
    document.getElementById("titulo").value = "";
    document.getElementById("contenido").value = "";
}
let totalArticulos = 0;
function agregarArticulo() {
    let titulo = document.getElementById("titulo").value;
    let contenido = document.getElementById("contenido").value;

    if (titulo === "" || contenido === "") {
        alert("Completa todos los campos");
        return;
    }

    let contenedor = document.getElementById("lista-articulos");

    let nuevoArticulo = document.createElement("div");

    nuevoArticulo.innerHTML = `
        <h4>${titulo}</h4>
        <p>${contenido}</p>
    `;

    contenedor.appendChild(nuevoArticulo);

    // 🔥 CONTADOR
    totalArticulos++;
    document.getElementById("contador").textContent = totalArticulos;

    document.getElementById("titulo").value = "";
    document.getElementById("contenido").value = "";
}
function enviarMensaje() {
    let nombre = document.getElementById("nombre").value;
    let mensaje = document.getElementById("mensaje").value;

    if (nombre === "" || mensaje === "") {
        alert("Completa todos los campos");
        return;
    }

    document.getElementById("respuesta").textContent = 
        "Gracias " + nombre + ", tu mensaje ha sido enviado.";

    // limpiar campos
    document.getElementById("nombre").value = "";
    document.getElementById("mensaje").value = "";
}