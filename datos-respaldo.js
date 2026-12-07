/* Datos de respaldo de Autos Morales
   Autor: Joahan Morales

   Son los mismos autos que hay en la base de datos (bd/autos_morales.sql).
   autos.js los usa cuando el servidor de Render esta apagado o no contesta,
   asi la pagina se sigue viendo en GitHub Pages. */

var autosRespaldo = [
    { nombre: "Nissan Versa Advance", categoria: "Sedán", anio: 2020, kilometraje: 58000, transmision: "Automático",
      precio: 198500, precioAnterior: null, imagen: "img/versa.jpg", detalles: "Un solo dueño, cámara de reversa", estado: "Disponible" },
    { nombre: "Kia Rio Hatchback", categoria: "Hatchback", anio: 2020, kilometraje: 35000, transmision: "Automático",
      precio: 174900, precioAnterior: 189900, imagen: "img/rio.jpg", detalles: "17 km por litro aprox., en oferta", estado: "Disponible" },
    { nombre: "Honda CR-V Turbo Plus", categoria: "SUV", anio: 2018, kilometraje: 72000, transmision: "Automático",
      precio: 349000, precioAnterior: null, imagen: "img/crv.jpg", detalles: "Motor 1.5 turbo, quemacocos y asientos de piel", estado: "Disponible" },
    { nombre: "Volkswagen Tiguan Comfortline", categoria: "SUV", anio: 2019, kilometraje: 66000, transmision: "Automático",
      precio: 365000, precioAnterior: null, imagen: "img/tiguan.jpg", detalles: "Tercera fila de asientos, llantas nuevas", estado: "Disponible" },
    { nombre: "Toyota Hilux", categoria: "Pickup", anio: 2021, kilometraje: 41000, transmision: "Estándar",
      precio: 415000, precioAnterior: null, imagen: "img/hilux.jpg", detalles: "Caja con protector, enganche para remolque", estado: "Disponible" },
    { nombre: "Volkswagen Jetta", categoria: "Sedán", anio: 2017, kilometraje: null, transmision: "Automático",
      precio: 215000, precioAnterior: null, imagen: "img/jetta.jpg", detalles: "Se vendió la semana pasada", estado: "Vendido" }
];
