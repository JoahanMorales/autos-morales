package autosmorales;

import java.net.URI;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

/*
 * Conexion a la base de datos PostgreSQL.
 * Autor: Joahan Morales
 *
 * Render nos da la direccion de la base en la variable DATABASE_URL con esta forma:
 *     postgres://usuario:contrasena@servidor:5432/nombre_bd
 * JDBC no entiende esa forma, asi que la partimos en pedazos.
 * Si no existe la variable, usamos una base local para probar en la compu.
 */
public class Conexion {

    public static Connection obtener() throws SQLException {
        // Tomcat no registra solo el driver que viene dentro del .war, hay que cargarlo a mano
        try {
            Class.forName("org.postgresql.Driver");
        } catch (ClassNotFoundException e) {
            throw new SQLException("No se encontro el driver de PostgreSQL");
        }

        String direccion = System.getenv("DATABASE_URL");

        if (direccion == null || direccion.isEmpty()) {
            // Base local de prueba
            return DriverManager.getConnection(
                    "jdbc:postgresql://localhost:5432/autos_morales", "postgres", "postgres");
        }

        URI uri = URI.create(direccion);
        String[] usuarioYContra = uri.getUserInfo().split(":", 2);
        int puerto = uri.getPort();
        if (puerto == -1) {
            puerto = 5432;
        }

        String url = "jdbc:postgresql://" + uri.getHost() + ":" + puerto + uri.getPath();

        // La direccion externa de Render (con puntos, ej. dpg-xxx.oregon-postgres.render.com) pide SSL.
        // La interna (ej. dpg-xxx-a) no.
        if (uri.getHost().contains(".")) {
            url = url + "?sslmode=require";
        }
        return DriverManager.getConnection(url, usuarioYContra[0], usuarioYContra[1]);
    }
}
