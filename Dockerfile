# Imagen para Render: compila el backend con Maven y lo corre en Tomcat 10
# Autor: Joahan Morales

# Paso 1: compilar el .war
FROM maven:3.9-eclipse-temurin-17 AS compilar
WORKDIR /app
COPY bd ./bd
COPY backend ./backend
RUN cd backend && mvn -q -B package -DskipTests

# Paso 2: Tomcat con el .war y la pagina
FROM tomcat:10.1-jdk17
RUN rm -rf /usr/local/tomcat/webapps/*
# El backend queda en /api  (ejemplo: /api/autos)
COPY --from=compilar /app/backend/target/api.war /usr/local/tomcat/webapps/api.war
# La pagina tambien se sirve desde Tomcat, en la raiz
COPY *.html *.css *.js catalogo.zip /usr/local/tomcat/webapps/ROOT/
COPY img /usr/local/tomcat/webapps/ROOT/img
COPY video /usr/local/tomcat/webapps/ROOT/video
EXPOSE 8080
CMD ["catalina.sh", "run"]
