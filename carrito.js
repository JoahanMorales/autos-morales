/* Carrito de compras de Autos Morales
   Autor: Joahan Morales

   El carrito se guarda en el navegador con localStorage,
   asi no se borra al cambiar de pagina. */


// Lee el carrito guardado. Si todavia no hay nada, regresa una lista vacia.
function leerCarrito() {
    var guardado = localStorage.getItem("carrito");

    if (guardado == null) {
        return [];
    }
    return JSON.parse(guardado);
}

// Guarda la lista de autos en el navegador
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Pone el precio con signo de pesos y comas: 174900 -> $174,900
function formatoPrecio(numero) {
    return "$" + numero.toLocaleString("es-MX");
}

// Se usa en los botones "Agregar al carrito"
function agregarAlCarrito(nombre, precio) {
    var carrito = leerCarrito();

    for (var i = 0; i < carrito.length; i++) {
        if (carrito[i].nombre == nombre) {
            alert("El " + nombre + " ya está en tu carrito.");
            return;
        }
    }

    carrito.push({ nombre: nombre, precio: precio });
    guardarCarrito(carrito);
    actualizarContador();
    alert("Se agregó el " + nombre + " a tu carrito.");
}

// Se usa en el boton "Quitar" de carrito.html
function quitarDelCarrito(posicion) {
    var carrito = leerCarrito();
    carrito.splice(posicion, 1);
    guardarCarrito(carrito);
    actualizarContador();
    mostrarCarrito();
}

// Se usa en el boton "Vaciar carrito" de carrito.html
function vaciarCarrito() {
    if (confirm("¿Seguro que quieres vaciar tu carrito?")) {
        guardarCarrito([]);
        actualizarContador();
        mostrarCarrito();
    }
}

// Cambia el numero que sale en el menu: Carrito (2)
function actualizarContador() {
    var contador = document.getElementById("contador");

    if (contador != null) {
        contador.innerHTML = leerCarrito().length;
    }

    var contadorAside = document.getElementById("contador-aside");

    if (contadorAside != null) {
        contadorAside.innerHTML = leerCarrito().length;
    }
}

// Dibuja la lista del carrito (solo existe en carrito.html)
function mostrarCarrito() {
    var lista = document.getElementById("lista-carrito");

    if (lista == null) {
        return;
    }

    var carrito = leerCarrito();
    var renglones = "";
    var total = 0;
    var mensaje = "Hola, quiero apartar:";

    for (var i = 0; i < carrito.length; i++) {
        // Cada auto es un renglon <li> de la lista
        renglones = renglones + "<li>" +
            "<span class='nombre-lista'>" + carrito[i].nombre + "</span>" +
            "<span class='precio-lista'>" + formatoPrecio(carrito[i].precio) + "</span>" +
            "<button class='boton-gris' onclick='quitarDelCarrito(" + i + ")'>Quitar</button>" +
            "</li>";

        total = total + carrito[i].precio;
        mensaje = mensaje + " " + carrito[i].nombre + ",";
    }

    if (carrito.length == 0) {
        renglones = "<li>Tu carrito está vacío. Ve a <a href='autos.html'>todos los autos</a> para agregar uno.</li>";
    }

    lista.innerHTML = renglones;
    document.getElementById("total").innerHTML = "Total: " + formatoPrecio(total);

    // El boton de WhatsApp lleva escrito el mensaje con los autos del carrito
    document.getElementById("apartar").href = "https://wa.me/525512345678?text=" + encodeURIComponent(mensaje);
}

// Al abrir cualquier pagina se actualiza el contador (y la lista si existe)
actualizarContador();
mostrarCarrito();
