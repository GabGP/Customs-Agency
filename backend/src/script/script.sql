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
    codigo CHAR(64) NOT NULL,
    rol INT NOT NULL,
    UNIQUE(documento_id), 
    UNIQUE(correo),
    PRIMARY KEY(id),
	FOREIGN KEY(pais) REFERENCES codigo_pais (id),
    FOREIGN KEY(rol) REFERENCES rol (id)
);

CREATE TABLE empleados
(
	usuario_id INT NOT NULL,
	empleado_id BIGINT UNSIGNED NOT NULL,
	activo BOOL NOT NULL,
	PRIMARY KEY (empleado_id),
	FOREIGN KEY (usuario_id) REFERENCES usuarios (id)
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
	duca_id INT,
	blanding INT NOT NULL,
	documento_id INT NOT NULL,
	transporte INT NOT NULL,
    pais_origen VARCHAR(3) NOT NULL,
    pais_destino VARCHAR(3) NOT NULL,
    exp_imp INT NOT NULL,
    status_id INT NOT NULL,
    UNIQUE(blanding),
    PRIMARY KEY(tracking_number),
    FOREIGN KEY(documento_id) REFERENCES usuarios (documento_id),
    FOREIGN KEY(status_id) REFERENCES status_imp_exp (id)
);

CREATE TABLE paquetes
(
	id INT NOT NULL AUTO_INCREMENT, 
    tracking_number VARCHAR(16) NOT NULL,
    descripcion VARCHAR(24) NOT NULL,
    fecha_carga_sistema DATE,
    categoria INT NOT NULL,
    unidades INT NOT NULL,
    peso_kg INT NOT NULL,
    volumen_m3 INT NOT NULL,
    precio_cont_usd DECIMAL(13,2) NOT NULL,
    PRIMARY KEY(id),
    FOREIGN KEY(tracking_number) REFERENCES exportaciones_importaciones (tracking_number)
);

CREATE TABLE paquetes_eliminados
(
	id INT NOT NULL, 
    tracking_number VARCHAR(16) NOT NULL,
    descripcion VARCHAR(24) NOT NULL,
    fecha_carga_sistema DATE,
    categoria INT NOT NULL,
    unidades INT NOT NULL,
    peso_kg INT NOT NULL,
    volumen_m3 INT NOT NULL,
    precio_cont_usd DECIMAL(13,2) NOT NULL,
	comentario VARCHAR(128),
	PRIMARY KEY (id),
    FOREIGN KEY(tracking_number) REFERENCES exportaciones_importaciones (tracking_number)
);

CREATE TABLE  precio_servicio
(
	precio_id INT NOT NULL,
	descripcion DECIMAL(13,2),
	cantidad INT NOT NULL,
	PRIMARY	KEY (precio_id)
)