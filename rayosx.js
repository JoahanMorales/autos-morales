/* Prende y apaga los rayos X
   Autor: Joahan Morales

   Los estilos de rayosx.css solo se aplican cuando el <body> tiene
   la clase "rayos". La pagina empieza sin rayos X. */

function cambiarRayosX()
{
    var boton = document.getElementById("boton-rx");

    if (document.body.className == "rayos")
    {
        document.body.className = "";
        boton.innerHTML = "Ver rayos X";
    }
    else
    {
        document.body.className = "rayos";
        boton.innerHTML = "Quitar rayos X";
    }
}
