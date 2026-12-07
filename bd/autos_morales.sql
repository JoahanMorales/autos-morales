-- Base de datos de Autos Morales (PostgreSQL)
-- Autor: Joahan Morales
-- Basada en el esquema de productos de FloreriaBD, pero para autos.
-- El servlet corre lo mismo al arrancar, asi que no es obligatorio correr este archivo a mano.

CREATE TABLE IF NOT EXISTS autos (
    id_auto         SERIAL PRIMARY KEY,
    nombre_auto     VARCHAR(80)   NOT NULL,
    categoria       VARCHAR(20)   NOT NULL,   -- Sedan, Hatchback, SUV o Pickup
    anio            INT           NOT NULL,
    kilometraje     INT,                       -- vacio si no lo sabemos
    transmision     VARCHAR(20)   NOT NULL,
    precio_auto     DECIMAL(10,2) NOT NULL,
    precio_anterior DECIMAL(10,2),             -- solo si esta en oferta
    imagen          VARCHAR(100)  NOT NULL,
    detalles        VARCHAR(200)  NOT NULL,
    estado          VARCHAR(20)   NOT NULL DEFAULT 'Disponible'   -- Disponible o Vendido
);

INSERT INTO autos (nombre_auto, categoria, anio, kilometraje, transmision, precio_auto, precio_anterior, imagen, detalles, estado) VALUES
('Nissan Versa Advance', 'Sedán', 2020, 58000, 'Automático', 198500, NULL, 'img/versa.jpg', 'Un solo dueño, cámara de reversa', 'Disponible'),
('Kia Rio Hatchback', 'Hatchback', 2020, 35000, 'Automático', 174900, 189900, 'img/rio.jpg', '17 km por litro aprox., en oferta', 'Disponible'),
('Honda CR-V Turbo Plus', 'SUV', 2018, 72000, 'Automático', 349000, NULL, 'img/crv.jpg', 'Motor 1.5 turbo, quemacocos y asientos de piel', 'Disponible'),
('Volkswagen Tiguan Comfortline', 'SUV', 2019, 66000, 'Automático', 365000, NULL, 'img/tiguan.jpg', 'Tercera fila de asientos, llantas nuevas', 'Disponible'),
('Toyota Hilux', 'Pickup', 2021, 41000, 'Estándar', 415000, NULL, 'img/hilux.jpg', 'Caja con protector, enganche para remolque', 'Disponible'),
('Volkswagen Jetta', 'Sedán', 2017, NULL, 'Automático', 215000, NULL, 'img/jetta.jpg', 'Se vendió la semana pasada', 'Vendido');

-- Consulta que usa la pagina
SELECT * FROM autos ORDER BY id_auto;
