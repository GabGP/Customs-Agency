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
    correo VARCHAR(64) NOT NULL,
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
	id INT NOT NULL,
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
    time timestamp NOT NULL,
    aduana varchar(2),
    sat varchar(2),
    UNIQUE(blanding),
    PRIMARY KEY(tracking_number),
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
	descripcion varchar(25),
	cantidad DECIMAL(13,2) NOT NULL,
	PRIMARY	KEY (precio_id)
);

-------------------------------------------------------------------------------------------

INSERT INTO eu_customs_agency.rol (nombre_rol) VALUES
	 ('ADMIN'),
	 ('CLIENT');

INSERT INTO eu_customs_agency.status_imp_exp (id, descripcion) VALUES
	 (-1, 'Registration Received'),
	 (0, 'Pending Verification'),
	 (1, 'Pending DUCA Submission'),
	 (2, 'Pending Payment'),
	 (3, 'Completed!');

INSERT INTO eu_customs_agency.precio_servicio (precio_id,descripcion,cantidad) VALUES
	 (1,'Price per kg',0.50),
	 (2,'Price per m³',0.50),
	 (3,'Price per Package',5.00),
	 (4,'Price per Procedure',20.00);

INSERT INTO eu_customs_agency.codigo_pais (nombre_pais,codigo_iso) VALUES
	 ('Guatemala','GT'),
	 ('México','MX'),
	 ('Estados Unidos','US'),
	 ('Canadá','CA'),
	 ('Brasil','BR'),
	 ('Argentina','AR'),
	 ('Chile','CL'),
	 ('Colombia','CO'),
	 ('Perú','PE'),
	 ('Venezuela','VE');
INSERT INTO eu_customs_agency.codigo_pais (nombre_pais,codigo_iso) VALUES
	 ('España','ES'),
	 ('Francia','FR'),
	 ('Alemania','DE'),
	 ('Italia','IT'),
	 ('Japón','JP'),
	 ('China','CN'),
	 ('India','IN'),
	 ('Rusia','RU'),
	 ('Sudáfrica','ZA'),
	 ('Australia','AU');
INSERT INTO eu_customs_agency.codigo_pais (nombre_pais,codigo_iso) VALUES
	 ('Bélgica','BE');

-------------------------------------------------------------------------------------------

CREATE TABLE impuestos
(
	idCategoria int NOT NULL,
	Nombre varchar(64),
	Impuesto decimal(2, 2),
	PRIMARY KEY (idCategoria)
);

CREATE TABLE transportes
(
	idTransporte int NOT NULL,
	Nombre varchar(10),
	PRIMARY KEY (idTransporte)
);

-------------------------------------------------------------------------------------------

CREATE TABLE logs_registration
(
	log_id int NOT NULL AUTO_INCREMENT,
	origin_ip varchar(32) NOT NULL,
	destination_ip varchar(32) NOT NULL,
	action varchar(128) NOT NULL,
	type varchar(128) NOT NULL,
	time timestamp NOT NULL,
	message text NOT NULL,
	PRIMARY KEY (log_id)
);

CREATE TABLE logs_verification
(
	log_id int NOT NULL AUTO_INCREMENT,
	origin_ip varchar(32) NOT NULL,
	destination_ip varchar(32) NOT NULL,
	action varchar(128) NOT NULL,
	type varchar(128) NOT NULL,
	time timestamp NOT NULL,
	message text NOT NULL,
	PRIMARY KEY (log_id)
);

CREATE TABLE logs_duca_submition
(
	log_id int NOT NULL AUTO_INCREMENT,
	origin_ip varchar(32) NOT NULL,
	destination_ip varchar(32) NOT NULL,
	action varchar(128) NOT NULL,
	type varchar(128) NOT NULL,
	time timestamp NOT NULL,
	message text NOT NULL,
	PRIMARY KEY (log_id)
);

CREATE TABLE logs_payment
(
	log_id int NOT NULL AUTO_INCREMENT,
	origin_ip varchar(32) NOT NULL,
	destination_ip varchar(32) NOT NULL,
	action varchar(128) NOT NULL,
	type varchar(128) NOT NULL,
	time timestamp NOT NULL,
	message text NOT NULL,
	PRIMARY KEY (log_id)
);

CREATE TABLE roles_ip 
(
	role_ip_id int NOT NULL AUTO_INCREMENT,
	ip varchar(32) NOT NULL,
	description varchar(128) NOT NULL,
	PRIMARY KEY (role_ip_id)
);

INSERT INTO eu_customs_agency.roles_ip
(role_ip_id, ip, description)
VALUES(1, '26.52.44.2', 'Customs Agency: BE');
INSERT INTO eu_customs_agency.roles_ip
(role_ip_id, ip, description)
VALUES(2, '26.65.135.152', 'Customs Agency: FR');
INSERT INTO eu_customs_agency.roles_ip
(role_ip_id, ip, description)
VALUES(3, '26.197.237.32', 'SAT: BE');
INSERT INTO eu_customs_agency.roles_ip
(role_ip_id, ip, description)
VALUES(4, '26.219.226.168', 'SAT: FR');
INSERT INTO eu_customs_agency.roles_ip
(role_ip_id, ip, description)
VALUES(5, '26.17.225.161', 'Customs: BE');
INSERT INTO eu_customs_agency.roles_ip
(role_ip_id, ip, description)
VALUES(6, '26.64.77.17', 'Customs: FR');