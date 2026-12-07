/* Catalogo de autos con AJAX (fetch)
   Autor: Joahan Morales

   1. Le pide los autos al servidor de Java (servlet /api/autos).
   2. Si el servidor no contesta en 8 segundos o da error, usa autosRespaldo
      (datos-respaldo.js) y avisa en la pagina.
   3. Dibuja cada auto como un <article> dentro de <div id="lista-autos">. */

// Cambia esta direccion por la de tu servicio en Render
var URL_API = "https://autos-morales.onrender.com/api/autos";


// Arma el HTML de un auto, igual que los <article> que antes estaban escritos a mano
function htmlDeUnAuto(auto) {
    var nombreCompleto = auto.nombre + " " + auto.anio;
    var nombreParaBoton = nombreCompleto.replace(/'/g, "\\'");

    var km = "Kilometraje por confirmar";
    if (auto.kilometraje != null) {
        km = auto.kilometraje.toLocaleString("es-MX") + " km";
    }

    var precio = formatoPrecio(auto.precio);
    if (auto.precioAnterior != null) {
        precio = "<span class='tachado'>" + formatoPrecio(auto.precioAnterior) + "</span> " + precio;
    }

    var etiqueta = auto.categoria;
    var clase = "";
    var boton = "<p><button class='boton' onclick=\"agregarAlCarrito('" + nombreParaBoton + "', " + auto.precio + ")\">Agregar al carrito</button></p>";

    if (auto.estado == "Vendido") {
        etiqueta = "Vendido";
        clase = " class='vendido'";
        boton = "";
    }

    return "<article" + clase + ">" +
        "<p class='rx'>&lt;article&gt;&lt;/article&gt;</p>" +
        "<img src='" + auto.imagen + "' alt='" + nombreCompleto + "' class='imagenflotante' width='180' height='120' />" +
        "<h3>" + nombreCompleto + " <span class='etiqueta'>" + etiqueta + "</span></h3>" +
        "<ul>" +
        "<li>" + km + ", " + auto.transmision.toLowerCase() + "</li>" +
        "<li>" + auto.detalles + "</li>" +
        "</ul>" +
        "<p class='precio'>" + precio + "</p>" +
        boton +
        "<p class='debajo'></p>" +
        "</article>";
}

// Acomoda los autos por grupo, con los mismos titulos y anclas de antes
function pintarAutos(autos) {
    var sedan = "";
    var suv = "";
    var pickup = "";
    var vendidos = "";

    for (var i = 0; i < autos.length; i++) {
        var auto = autos[i];

        if (auto.estado == "Vendido") {
            vendidos = vendidos + htmlDeUnAuto(auto);
        } else if (auto.categoria == "SUV") {
            suv = suv + htmlDeUnAuto(auto);
        } else if (auto.categoria == "Pickup") {
            pickup = pickup + htmlDeUnAuto(auto);
        } else {
            sedan = sedan + htmlDeUnAuto(auto);
        }
    }

    document.getElementById("lista-autos").innerHTML =
        "<span class='ancla' id='sedan'></span><h4 class='grupo'>Sedán y hatchback</h4>" + sedan +
        "<span class='ancla' id='suv'></span><h4 class='grupo'>SUV</h4>" + suv +
        "<span class='ancla' id='pickup'></span><h4 class='grupo'>Pickup</h4>" + pickup +
        "<h4 class='grupo'>Vendidos recientemente</h4>" + vendidos;

    // Si alguien llego con autos.html#suv, lo bajamos a esa parte ya que existe
    if (location.hash != "") {
        var destino = document.getElementById(location.hash.substring(1));
        if (destino != null) {
            destino.scrollIntoView();
        }
    }
}

// Se usa cuando el servidor no contesta
function usarRespaldo() {
    var aviso = document.getElementById("aviso-datos");
    aviso.innerHTML = "El servidor está apagado o tardó mucho en contestar. Estás viendo los autos de respaldo; los precios pueden no estar actualizados.";
    aviso.className = "aviso";
    pintarAutos(autosRespaldo);
}

function cargarAutos() {
    // Si en 8 segundos no hay respuesta, se cancela la peticion
    var control = new AbortController();
    var reloj = setTimeout(function () { control.abort(); }, 8000);

    fetch(URL_API, { signal: control.signal })
        .then(function (respuesta) {
            clearTimeout(reloj);
            if (!respuesta.ok) {
                throw new Error("El servidor respondió con error " + respuesta.status);
            }
            return respuesta.json();
        })
        .then(function (autos) {
            document.getElementById("aviso-datos").innerHTML = "Autos cargados desde la base de datos.";
            pintarAutos(autos);
        })
        .catch(function (error) {
            console.log("No se pudo usar el servidor: " + error.message);
            usarRespaldo();
        });
}

cargarAutos();
