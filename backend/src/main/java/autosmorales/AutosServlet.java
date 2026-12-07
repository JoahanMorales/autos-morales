package autosmorales;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

/*
 * Servlet que regresa la lista de autos en formato JSON.
 * Autor: Joahan Morales
 *
 * La pagina (autos.js) lo llama con fetch a:  /api/autos
 */
@WebServlet("/autos")
public class AutosServlet extends HttpServlet {

    // Se ejecuta una sola vez, cuando Tomcat arranca el servlet.
    // Crea la tabla y mete los autos si la base esta vacia.
    @Override
    public void init() throws ServletException {
        try (Connection con = Conexion.obtener();
             Statement st = con.createStatement()) {

            // El archivo trae: [0] CREATE TABLE, [1] INSERT de los autos, [2] un SELECT de ejemplo
            String[] sentencias = leerArchivoSql().split(";");

            st.execute(sentencias[0]);

            ResultSet rs = st.executeQuery("SELECT COUNT(*) FROM autos");
            rs.next();
            if (rs.getInt(1) == 0) {
                st.execute(sentencias[1]);
            }
        } catch (Exception e) {
            // Si la base esta apagada no truena Tomcat; la pagina usara sus datos de respaldo.
            System.out.println("No se pudo preparar la base de datos: " + e.getMessage());
        }
    }

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) throws IOException {
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        // Permite que la pagina de GitHub Pages (otro dominio) lea la respuesta
        response.setHeader("Access-Control-Allow-Origin", "*");

        StringBuilder json = new StringBuilder("[");

        try (Connection con = Conexion.obtener();
             Statement st = con.createStatement();
             ResultSet rs = st.executeQuery("SELECT * FROM autos ORDER BY id_auto")) {

            while (rs.next()) {
                if (json.length() > 1) {
                    json.append(",");
                }
                json.append("{");
                json.append("\"id\":").append(rs.getInt("id_auto")).append(",");
                json.append("\"nombre\":").append(texto(rs.getString("nombre_auto"))).append(",");
                json.append("\"categoria\":").append(texto(rs.getString("categoria"))).append(",");
                json.append("\"anio\":").append(rs.getInt("anio")).append(",");
                json.append("\"kilometraje\":").append(rs.getObject("kilometraje")).append(",");
                json.append("\"transmision\":").append(texto(rs.getString("transmision"))).append(",");
                json.append("\"precio\":").append(rs.getBigDecimal("precio_auto")).append(",");
                json.append("\"precioAnterior\":").append(rs.getBigDecimal("precio_anterior")).append(",");
                json.append("\"imagen\":").append(texto(rs.getString("imagen"))).append(",");
                json.append("\"detalles\":").append(texto(rs.getString("detalles"))).append(",");
                json.append("\"estado\":").append(texto(rs.getString("estado")));
                json.append("}");
            }
        } catch (SQLException e) {
            System.out.println("Error al leer los autos: " + e.getMessage());
            // Error 503: la pagina lo detecta y usa los datos de respaldo
            response.setStatus(503);
            response.getWriter().print("{\"error\":\"No hay conexion con la base de datos\"}");
            return;
        }

        json.append("]");
        response.getWriter().print(json);
    }

    // Pone comillas al texto y escapa las comillas y diagonales que traiga
    private String texto(String valor) {
        if (valor == null) {
            return "null";
        }
        return "\"" + valor.replace("\\", "\\\\").replace("\"", "\\\"") + "\"";
    }

    // Lee bd/autos_morales.sql (Maven lo copia dentro del .war)
    private String leerArchivoSql() throws IOException {
        try (InputStream archivo = getClass().getResourceAsStream("/autos_morales.sql")) {
            return new String(archivo.readAllBytes(), StandardCharsets.UTF_8);
        }
    }
}
