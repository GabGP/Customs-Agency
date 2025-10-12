USE eu_customs_agency;

CREATE TABLE codigo_pais
(
	id INT NOT NULL AUTO_INCREMENT,
	nombre_pais VARCHAR(200) NOT NULL,
	codigo_iso VARCHAR(3) NOT NULL,
	UNIQUE(nombre_pais),
	UNIQUE(codigo_iso),
	PRIMARY KEY(id)
);

CREATE TABLE pais_aduanas
(
	id INT NULL AUTO_INCREMENT,
	pais_id INT NOT NULL,
	nombre VARCHAR(50) NOT NULL,
	PRIMARY KEY(id),
	FOREIGN KEY(pais_id) REFERENCES codigo_pais (id)
);

CREATE TABLE rol
(
	id INT NOT NULL AUTO_INCREMENT,
	nombre_rol VARCHAR(50) NOT NULL,
	UNIQUE(nombre_rol),
	PRIMARY KEY(id)
);

CREATE TABLE usuarios
(
	id INT AUTO_INCREMENT,
	nombre VARCHAR(16) NOT NULL,
	apellido VARCHAR(16) NOT NULL,
	pais INT NOT NULL,
	documento_id INT NOT NULL, -- DUI
    telefono INT NOT NULL,
    correo VARCHAR(16) NOT NULL,
    codigo VARCHAR(16) NOT NULL,
    rol INT NOT NULL,
    UNIQUE(documento_id), 
    UNIQUE(correo),
    PRIMARY KEY(id),
	FOREIGN KEY(pais) REFERENCES codigo_pais (id),
    FOREIGN KEY(rol) REFERENCES rol (id)
);

CREATE TABLE paquetes
(
	id INT NOT NULL AUTO_INCREMENT, 
    usuario_id INT NOT NULL,
    descripcion VARCHAR(24) NOT NULL,
    fecha_carga_sistema DATE,
    unidades INT NOT NULL,
    peso_kg INT NOT NULL,
    volumen_m3 INT NOT NULL,
    precio_cont_$ INT NOT NULL,
    categoria INT NOT NULL,
    PRIMARY KEY(id),
    FOREIGN KEY(usuario_id) REFERENCES usuarios (id)
);

CREATE TABLE status_imp_exp
(
	id INT NOT NULL AUTO_INCREMENT,
    descripcion VARCHAR(24) NOT NULL,
    PRIMARY KEY (id)
);

CREATE TABLE exportaciones_importaciones
(
	tracking_number VARCHAR(16) NOT NULL,
	documento_id INT NOT NULL,
	transporte INT NOT NULL,
    pais_origen INT NOT NULL,
    pais_destino INT NOT NULL,
    exp_imp INT NOT NULL,
    status_id INT NOT NULL,
    UNIQUE(tracking_number),
    PRIMARY KEY(tracking_number),
    FOREIGN KEY(documento_id) REFERENCES usuarios (documento_id),
    FOREIGN KEY(pais_origen) REFERENCES codigo_pais (id),
    FOREIGN KEY(pais_destino) REFERENCES codigo_pais (id),
    FOREIGN KEY(status_id) REFERENCES status_imp_exp (id)
);

CREATE TABLE exportaciones_importaciones_paquetes
(
	tracking_number VARCHAR(16) NOT NULL,
    paquete_id INT NOT NULL,
    FOREIGN KEY(tracking_number) REFERENCES exportaciones_importaciones (tracking_number),
    FOREIGN KEY(paquete_id) REFERENCES paquetes (id)
);