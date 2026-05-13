USE demo_contador;

DROP TABLE IF EXISTS contador;

CREATE TABLE contador (
    id INT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    valor INT NOT NULL
);

INSERT INTO contador (id, nombre, valor)
VALUES
(1, 'Contador A', 0),
(2, 'Contador B', 0),
(3, 'Contador C', 0);
