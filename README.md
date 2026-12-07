# Autos Morales

Página en línea: https://autos-morales.onrender.com

Página web de un lote de autos seminuevos (Programación Web, UPIICSA).

- `index.html`, `autos.html`, `carrito.html`, `contacto.html` - las páginas
- `estilo.css`, `secciones.css`, `rayosx.css` - estilos (rayos X muestra las etiquetas de cada sección)
- `carrito.js` - carrito guardado en el navegador (localStorage); se aparta por WhatsApp
- `autos.js` - pide los autos al servidor con fetch (AJAX)
- `datos-respaldo.js` - los mismos autos, por si el servidor está apagado
- `bd/autos_morales.sql` - base de datos PostgreSQL (tabla `autos`)
- `backend/` - servlet en Java (`/api/autos`) que lee la base y regresa JSON
- `Dockerfile` y `render.yaml` - para subir el backend y la base a Render

## Cómo verla

- Sin servidor: abrir `index.html` o publicar la carpeta en GitHub Pages. `autos.html` avisa que usa los datos de respaldo.
- Con servidor: en Render, New → Blueprint → este repositorio. Crea la base y el servicio; el servlet crea la tabla y mete los autos la primera vez.
  El servidor está en https://autos-morales.onrender.com y el catálogo en https://autos-morales.onrender.com/api/autos

## Compilar el backend en la compu

```
cd backend
mvn package
```
