USE eu_customs_agency;

CREATE TABLE codigo_pais
(
	id INT NOT NULL,
    nombre_pais VARCHAR(16),
    PRIMARY KEY(id)
);

CREATE TABLE usuarios
(
	id INT AUTO_INCREMENT,
    nombre VARCHAR(16) NOT NULL,
    apellido VARCHAR(16) NOT NULL,
    pais INT NOT NULL,
    documento_id INT NOT NULL,
    telefono INT NOT NULL,
    correo VARCHAR(16) NOT NULL,
    codigo VARCHAR(16) NOT NULL, -- MD5
    UNIQUE(documento_id, correo),
    PRIMARY KEY(id),
	FOREIGN KEY(pais) REFERENCES codigo_pais (id)    
);

CREATE TABLE paquetes
(
	id INT NOT NULL, 
    usuario_id INT NOT NULL, -- UPDATE
    fecha_carga_sistema DATE,
    peso_kg INT NOT NULL,
    volumen_m3 INT NOT NULL, -- UPDATE
    precio_cont_$ INT NOT NULL,
    categoria INT NOT NULL, -- UPDATE
    PRIMARY KEY(id),
    FOREIGN KEY(usuario_id) REFERENCES usuarios (id)
);

CREATE TABLE status_imp_exp
(
	id INT NOT NULL,
    descripcion VARCHAR(16),
    PRIMARY KEY (id)
);

CREATE TABLE exportaciones_importaciones
(
	id INT,
    codigo_paquete INT NOT NULL,
    pais_origen INT NOT NULL,
    pais_destino INT NOT NULL,
    tracking_number VARCHAR(16) NOT NULL,
    status_id INT NOT NULL, -- UPDATE
    UNIQUE(tracking_number),
    PRIMARY KEY(id),
    FOREIGN KEY(codigo_paquete) REFERENCES paquetes (id),
    FOREIGN KEY(pais_origen) REFERENCES codigo_pais (id),
    FOREIGN KEY(pais_destino) REFERENCES codigo_pais (id),
    FOREIGN KEY(status_id) REFERENCES status_imp_exp (id)
);

-- discutir de la tabla precios

