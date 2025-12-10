CREATE TABLE IF NOT EXISTS personas (
id SERIAL PRIMARY KEY,
nombre VARCHAR(50) NOT NULL,
edad INT NOT NULL,
ciudad VARCHAR(50)
);


INSERT INTO personas (nombre, edad, ciudad) VALUES
('Ana', 25, 'Madrid'),
('Luis', 30, 'Sevilla'),
('Carlos', 40, 'Barcelona'),
('María', 22, 'Valencia');