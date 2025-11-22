const pool = require("../../config/database");

module.exports = (app) => {

    // REGISTER SERVICE
    app.post("/service-register", async (req, res) => {
        let connection = null;
        let originIP = getOriginIP(req);
        let errorMessage = { error: false, message: "" };

        try {
            service = req.body.servicio
            packages = req.body.paquetes

            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_registration (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [originIP, req.headers.host, "Registration", "Request", req.body]
            );

            await connection.query("ROLLBACK;");
            //await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;");
            await connection.query("START TRANSACTION;");

            await connection.query(
                "INSERT INTO exportaciones_importaciones (tracking_number, blanding, documento_id, exp_imp, transporte, pais_origen, pais_destino, status_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?);",
                [service.tracking_number, service.blanding, service.documento_id, service.exp_imp, service.transporte, service.pais_origen, service.pais_destino, service.status_id]
            );

            for (let index = 0; index < packages.length; index++) {
                const currPackage = packages[index];

                if (currPackage.precio_cont_usd > 0 && currPackage.precio_cont_usd <= 9999999999.99) {

                    if (currPackage.volumen_m3 > 0 && currPackage.volumen_m3 <= 999999999) {

                        if (currPackage.peso_kg > 0 && currPackage.peso_kg <= 999999999) {

                            if (currPackage.unidades > 0 && currPackage.unidades <= 999999999) {

                                await connection.query(
                                    "INSERT INTO paquetes (tracking_number, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_usd, categoria) VALUES (?, ?, DATE_FORMAT(NOW(),'%Y%m%d'), ?, ?, ?, ?, ?);",
                                    [currPackage.tracking_number, currPackage.descripcion, currPackage.unidades, currPackage.peso_kg, currPackage.volumen_m3, currPackage.precio_cont_usd, currPackage.categoria]
                                );

                            } else {

                                errorMessage = { error: true, message: `The amount of units for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                            }

                        } else {

                            errorMessage = { error: true, message: `The weight for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                        }

                    } else {

                        errorMessage = { error: true, message: `The volume for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                    }

                } else {

                    errorMessage = { error: true, message: `The content price for ${currPackage.descripcion} is out of range: 0.00-9,999,999,999.99` }

                }

            }

            if (errorMessage.error == true) {

                await connection.query("ROLLBACK;");

                await connection.query(
                    "INSERT INTO logs_registration (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Registration", "Response", {
                        status: 1,
                        message: errorMessage.message
                    }]
                );

                res.json({
                    status: 1,
                    message: errorMessage.message
                });

            } else {

                await connection.query("COMMIT;");

                await connection.query(
                    "INSERT INTO logs_registration (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Registration", "Response", {
                        status: 0,
                        message: "This service has been successfully registered!"
                    }]
                );

                res.json({
                    status: 0,
                    message: "This service has been successfully registered!"
                });

            }

        } catch (error) {
            connection = await pool.getConnection();
            await connection.query("ROLLBACK;");

            await connection.query(
                "INSERT INTO logs_registration (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.headers.host, originIP, "Registration", "Response", {
                    status: 1,
                    message: `${error}`
                }]
            );

            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // UPDATE PACKAGES
    app.post("/service-update", async (req, res) => {
        let connection = null;
        let originIP = getOriginIP(req);
        let errorMessage = { error: false, message: "" };

        try {
            packages = req.body.paquetes
            deletedPackages = req.body.paquetes_eliminados

            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [originIP, req.headers.host, "Service Update", "Request", req.body]
            );

            await connection.query("ROLLBACK;");
            //await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;");
            await connection.query("START TRANSACTION;");

            for (let index = 0; index < packages.length; index++) {
                const currPackage = packages[index];

                if (currPackage.paquete_id != undefined) {

                    if ((currPackage.precio_cont_usd > 0 && currPackage.precio_cont_usd <= 9999999999.99) || (currPackage.precio_cont_$ > 0 && currPackage.precio_cont_$ <= 9999999999.99)) {

                        if (currPackage.volumen_m3 > 0 && currPackage.volumen_m3 <= 999999999) {

                            if (currPackage.peso_kg > 0 && currPackage.peso_kg <= 999999999) {

                                if (currPackage.unidades > 0 && currPackage.unidades <= 999999999) {

                                    if (currPackage.precio_cont_usd != undefined) {

                                        await connection.query(
                                        "UPDATE paquetes SET descripcion = ?, unidades = ?, peso_kg = ?, volumen_m3 = ?, precio_cont_usd = ?, categoria = ? WHERE id = ? AND tracking_number = ?;",
                                        [currPackage.descripcion, currPackage.unidades, currPackage.peso_kg, currPackage.volumen_m3, currPackage.precio_cont_usd, currPackage.categoria, currPackage.paquete_id, currPackage.tracking_number]
                                    );

                                    } else {
                                        await connection.query(
                                        "UPDATE paquetes SET descripcion = ?, unidades = ?, peso_kg = ?, volumen_m3 = ?, precio_cont_usd = ?, categoria = ? WHERE id = ? AND tracking_number = ?;",
                                        [currPackage.descripcion, currPackage.unidades, currPackage.peso_kg, currPackage.volumen_m3, currPackage.precio_cont_$, currPackage.categoria, currPackage.paquete_id, currPackage.tracking_number]
                                    );
                                    }

                                    

                                } else {

                                    errorMessage = { error: true, message: `The amount of units for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                                }

                            } else {

                                errorMessage = { error: true, message: `The weight for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                            }

                        } else {

                            errorMessage = { error: true, message: `The volume for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                        }

                    } else {

                        errorMessage = { error: true, message: `The content price for ${currPackage.descripcion} is out of range: 0.00-9,999,999,999.99` }

                    }

                } else {

                    if ((currPackage.precio_cont_usd > 0 && currPackage.precio_cont_usd <= 9999999999.99) || (currPackage.precio_cont_$ > 0 && currPackage.precio_cont_$ <= 9999999999.99)) {

                        if (currPackage.volumen_m3 > 0 && currPackage.volumen_m3 <= 999999999) {

                            if (currPackage.peso_kg > 0 && currPackage.peso_kg <= 999999999) {

                                if (currPackage.unidades > 0 && currPackage.unidades <= 999999999) {

                                    if (currPackage.precio_cont_usd != undefined) {

                                        await connection.query(
                                            "INSERT INTO paquetes (tracking_number, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_usd, categoria) VALUES (?, ?, DATE_FORMAT(NOW(),'%Y%m%d'), ?, ?, ?, ?, ?);",
                                            [currPackage.tracking_number, currPackage.descripcion, currPackage.unidades, currPackage.peso_kg, currPackage.volumen_m3, currPackage.precio_cont_usd, currPackage.categoria]
                                        );

                                    } else {
                                        await connection.query(
                                            "INSERT INTO paquetes (tracking_number, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_usd, categoria) VALUES (?, ?, DATE_FORMAT(NOW(),'%Y%m%d'), ?, ?, ?, ?, ?);",
                                            [currPackage.tracking_number, currPackage.descripcion, currPackage.unidades, currPackage.peso_kg, currPackage.volumen_m3, currPackage.precio_cont_$, currPackage.categoria]
                                        );
                                    }

                                } else {

                                    errorMessage = { error: true, message: `The amount of units for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                                }

                            } else {

                                errorMessage = { error: true, message: `The weight for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                            }

                        } else {

                            errorMessage = { error: true, message: `The volume for ${currPackage.descripcion} is out of range: 0-999,999,999` }

                        }

                    } else {

                        errorMessage = { error: true, message: `The content price for ${currPackage.descripcion} is out of range: 0.00-9,999,999,999.99` }

                    }

                }

            }

            for (let index = 0; index < deletedPackages.length; index++) {
                const currPackage = deletedPackages[index];

                const deletedPackage = await connection.query(
                    "SELECT * FROM paquetes WHERE id = ? AND tracking_number = ?;",
                    [currPackage.paquete_id, currPackage.tracking_number]
                );

                if (deletedPackage[0].precio_cont_usd != undefined) {
                    await connection.query(
                        "INSERT INTO paquetes_eliminados (id, tracking_number, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_usd, categoria, comentario) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);",
                        [
                            currPackage.paquete_id,
                            currPackage.tracking_number,
                            deletedPackage[0].descripcion,
                            deletedPackage[0].fecha_carga_sistema,
                            deletedPackage[0].unidades,
                            deletedPackage[0].peso_kg,
                            deletedPackage[0].volumen_m3,
                            deletedPackage[0].precio_cont_usd,
                            deletedPackage[0].categoria,
                            currPackage.comentario
                        ]
                    );
                } else {
                    await connection.query(
                        "INSERT INTO paquetes_eliminados (id, tracking_number, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_usd, categoria, comentario) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?);",
                        [
                            currPackage.paquete_id,
                            currPackage.tracking_number,
                            deletedPackage[0].descripcion,
                            deletedPackage[0].fecha_carga_sistema,
                            deletedPackage[0].unidades,
                            deletedPackage[0].peso_kg,
                            deletedPackage[0].volumen_m3,
                            deletedPackage[0].precio_cont_$,
                            deletedPackage[0].categoria,
                            currPackage.comentario
                        ]
                    );
                }

                await connection.query(
                    "DELETE FROM paquetes WHERE id = ? AND tracking_number = ?;",
                    [currPackage.paquete_id, currPackage.tracking_number]
                );

            }

            if (errorMessage.error == true) {

                await connection.query("ROLLBACK;");

                await connection.query(
                    "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Service Update", "Response", {
                        status: 1,
                        message: errorMessage.message
                    }]
                );

                res.json({
                    status: 1,
                    message: errorMessage.message
                });

            } else {

                await connection.query("COMMIT;");

                await connection.query(
                    "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Service Update", "Response", {
                        status: 0,
                        message: "Transaction succesfully done!"
                    }]
                );

                res.json({
                    status: 0,
                    message: "Transaction succesfully done!"
                });

            }

        } catch (error) {
            connection = await pool.getConnection();
            await connection.query("ROLLBACK;");

            await connection.query(
                "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.headers.host, originIP, "Service Update", "Response", {
                    status: 1,
                    message: `${error}`
                }]
            );

            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // UPDATE SERVICE STATUS EXTERNAL
    app.post("/service-status-update", async (req, res) => {
        let connection = null;
        let originIP = getOriginIP(req);

        try {
            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [originIP, req.headers.host, "Service Status Update", "Request", req.body]
            );

            if ((req.body.status_id == 0) || (req.body.status_id == 1)) {

                await connection.query("UPDATE exportaciones_importaciones SET status_id = ? WHERE tracking_number = ?",
                    [req.body.status_id, req.body.tracking_number]);

                await connection.query(
                    "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Service Status Update", "Response", {
                        status: 0,
                        message: "Status succesfully updated!"
                    }]
                );

                res.json({
                    status: 0,
                    message: "Status succesfully updated!"
                });

            } else {

                await connection.query(
                    "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Service Status Update", "Response", {
                        status: 1,
                        message: "Error: The status_id can only be changed to 0 or 1"
                    }]
                );

                res.json({
                    status: 1,
                    message: "Error: The status_id can only be changed to 0 or 1"
                });

            }


        } catch (error) {

            await connection.query(
                "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.headers.host, originIP, "Service Status Update", "Response", {
                    status: 1,
                    message: `${error}`
                }]
            );

            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // UPDATE SERVICE STATUS LOCAL
    app.post("/service-status-update-local", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();

            if ((req.body.status_id >= -1) && (req.body.status_id <= 3)) {

                await connection.query("UPDATE exportaciones_importaciones SET status_id = ? WHERE tracking_number = ?",
                    [req.body.status_id, req.body.tracking_number]);

                res.json({
                    status: 0,
                    message: "Status succesfully updated!"
                });

            } else {

                res.json({
                    status: 1,
                    message: "Error: The status_id can only be changed within -1 and 3"
                });

            }


        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // UPDATE SERVICE DUCA ID
    app.post("/service-duca-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE exportaciones_importaciones SET duca_id = ? WHERE tracking_number = ?",
                [req.body.duca_id, req.body.tracking_number]);

            res.json({
                status: 0,
                message: "DUCA succesfully updated!"
            });

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // GET SERVICES SUMMARY
    app.post("/services-summary", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    ei.tracking_number ,
                    ei.blanding ,
                    count(p.id) AS packages_count,
                    ei.exp_imp ,
                    ei.pais_origen,
                    ei.pais_destino ,
                    sie.descripcion AS status ,
                    ei.time
                FROM
                    exportaciones_importaciones ei,
                    paquetes p,
                    status_imp_exp sie
                WHERE
                    ei.tracking_number = p.tracking_number
                    AND ei.status_id = sie.id
                    AND ei.documento_id = ?
                GROUP BY
                    ei.tracking_number
                ORDER BY
                    sie.descripcion DESC,
                    ei.time DESC;`,
                [req.body.documento_id]);


            var newData = [];

            data.forEach(element => {
                var newJSON = {
                    tracking_number: element.tracking_number,
                    blanding: element.blanding,
                    packages_count: Number(element.packages_count),
                    service_type: element.exp_imp,
                    pais_origen: element.pais_origen,
                    pais_destino: element.pais_destino,
                    status: element.status,
                    time: element.time
                }
                newData.push(newJSON);
            });

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Package service obtained!",
                    data: newData
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // GET SERVICES SUMMARY (ADMIN)
    app.get("/services-summary-admin", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    ei.tracking_number ,
                    ei.blanding ,
                    count(p.id) AS packages_count,
                    ei.exp_imp ,
                    ei.pais_origen,
                    ei.pais_destino ,
                    sie.descripcion AS status ,
                    ei.time
                FROM
                    exportaciones_importaciones ei,
                    paquetes p,
                    status_imp_exp sie
                WHERE
                    ei.tracking_number = p.tracking_number
                    AND ei.status_id = sie.id
                GROUP BY
                    ei.tracking_number
                ORDER BY
                    sie.descripcion DESC, 
                    ei.time DESC;`);

            var newData = [];

            data.forEach(element => {
                var newJSON = {
                    tracking_number: element.tracking_number,
                    blanding: element.blanding,
                    packages_count: Number(element.packages_count),
                    service_type: element.exp_imp,
                    pais_origen: element.pais_origen,
                    pais_destino: element.pais_destino,
                    status: element.status,
                    time: element.time
                }
                newData.push(newJSON);
            });

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Package service obtained!",
                    data: newData
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // GET PENDING SERVICES
    app.post("/services-pending", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    count(ei2.packages_service) AS services_count
                FROM
                    (
                    SELECT
                        count(ei.tracking_number) AS packages_service
                    FROM
                        exportaciones_importaciones ei,
                        paquetes p
                    WHERE
                        ei.tracking_number = p.tracking_number
                        AND ei.status_id < 3
                        AND ei.documento_id = ?
                    GROUP BY
                        ei.tracking_number
                ) ei2;`,
                [req.body.documento_id]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Services count obtained!",
                    data: Number(data[0].services_count)
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // GET PENDING SERVICES (ADMIN)
    app.get("/services-pending-admin", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    count(ei2.packages_service) AS services_count
                FROM
                    (
                    SELECT
                        count(ei.tracking_number) AS packages_service
                    FROM
                        exportaciones_importaciones ei,
                        paquetes p
                    WHERE
                        ei.tracking_number = p.tracking_number
                        AND ei.status_id < 3
                    GROUP BY
                        ei.tracking_number
                ) ei2;`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Pending services obtained!",
                    data: Number(data[0].services_count)
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // GET PACKAGE-SERVICE
    app.get("/package-service-get/:tracking_number/:documento_id", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`
                SELECT
                    ei.documento_id ,
                    ei.tracking_number ,
                    ei.blanding ,
                    ei.exp_imp,
                    ei.transporte ,
                    ei.pais_origen ,
                    po.nombre_pais AS nombre_pais_origen,
                    po.codigo_iso AS codigo_iso_origen,
                    ei.pais_destino ,
                    pd.nombre_pais AS nombre_pais_destino,
                    pd.codigo_iso AS codigo_iso_destino,
                    p.id AS paquete_id,
                    p.fecha_carga_sistema ,
                    p.descripcion ,
                    p.categoria ,
                    p.unidades ,
                    p.peso_kg ,
                    p.volumen_m3 ,
                    p.precio_cont_usd ,
                    ei.status_id ,
                    sie.descripcion AS status ,
                    ei.aduana ,
                    ei.sat
                FROM
                    exportaciones_importaciones ei,
                    paquetes p,
                    status_imp_exp sie ,
                    (
                        SELECT
                            ei.tracking_number ,
                            cp.codigo_iso ,
                            cp.nombre_pais
                        FROM
                            exportaciones_importaciones ei ,
                            codigo_pais cp
                        WHERE
                            ei.pais_origen = cp.codigo_iso
                    ) AS po,
                    (
                        SELECT
                            ei.tracking_number ,
                            cp.codigo_iso ,
                            cp.nombre_pais
                        FROM
                            exportaciones_importaciones ei ,
                            codigo_pais cp
                        WHERE
                            ei.pais_destino = cp.codigo_iso
                    ) AS pd
                WHERE
                    ei.tracking_number = p.tracking_number
                    AND ei.tracking_number = po.tracking_number
                    AND ei.tracking_number = pd.tracking_number
                    AND sie.id = ei.status_id
                    AND ei.tracking_number = ?
                    AND ei.documento_id = ?
                ;`, [req.params.tracking_number, req.params.documento_id]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Package service obtained!",
                    data: data
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //GET PACKAGE-SERVICE (ADMIN)
    app.get("/package-service-get-admin/:tracking_number", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`
                SELECT
                    ei.documento_id ,
                    ei.tracking_number ,
                    ei.blanding ,
                    ei.exp_imp,
                    ei.transporte ,
                    ei.pais_origen ,
                    po.nombre_pais AS nombre_pais_origen,
                    po.codigo_iso AS codigo_iso_origen,
                    ei.pais_destino ,
                    pd.nombre_pais AS nombre_pais_destino,
                    pd.codigo_iso AS codigo_iso_destino,
                    p.id AS paquete_id,
                    p.fecha_carga_sistema ,
                    p.descripcion ,
                    p.categoria ,
                    p.unidades ,
                    p.peso_kg ,
                    p.volumen_m3 ,
                    p.precio_cont_usd ,
                    ei.status_id ,
                    sie.descripcion AS status ,
                    ei.aduana ,
                    ei.sat
                FROM
                    exportaciones_importaciones ei,
                    paquetes p,
                    status_imp_exp sie ,
                    (
                        SELECT
                            ei.tracking_number ,
                            cp.codigo_iso ,
                            cp.nombre_pais
                        FROM
                            exportaciones_importaciones ei ,
                            codigo_pais cp
                        WHERE
                            ei.pais_origen = cp.codigo_iso
                    ) AS po,
                    (
                        SELECT
                            ei.tracking_number ,
                            cp.codigo_iso ,
                            cp.nombre_pais
                        FROM
                            exportaciones_importaciones ei ,
                            codigo_pais cp
                        WHERE
                            ei.pais_destino = cp.codigo_iso
                    ) AS pd
                WHERE
                    ei.tracking_number = p.tracking_number
                    AND ei.tracking_number = po.tracking_number
                    AND ei.tracking_number = pd.tracking_number
                    AND sie.id = ei.status_id
                    AND ei.tracking_number = ?
                ;`, [req.params.tracking_number]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Package service obtained!",
                    data: data
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //GET DUCA
    app.get("/service-duca-get/:tracking_number", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`
                SELECT
                    ei.duca_id
                FROM
                    exportaciones_importaciones ei
                WHERE
                    ei.tracking_number = ?
                ;`, [req.params.tracking_number]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Package service obtained!",
                    data: data
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //UPDATE CUSTOMS
    app.post("/service-customs-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE exportaciones_importaciones SET aduana = ? WHERE tracking_number = ?",
                [req.body.aduana, req.body.tracking_number]);

            res.json({
                status: 0,
                message: "Aduana succesfully updated!"
            });

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //UPDATE SAT
    app.post("/service-sat-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE exportaciones_importaciones SET sat = ? WHERE tracking_number = ?",
                [req.body.sat, req.body.tracking_number]);

            res.json({
                status: 0,
                message: "SAT succesfully updated!"
            });

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    ///////////////////////////
    //
    //     DELETED PACKAGES
    //
    ///////////////////////////

    //GET DELETED PACKAGES
    app.post("/services-packages-deleted", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    pe.id ,
                    pe.tracking_number ,
                    pe.descripcion ,
                    pe.fecha_carga_sistema ,
                    pe.categoria ,
                    pe.unidades ,
                    pe.peso_kg ,
                    pe.volumen_m3 ,
                    pe.precio_cont_usd ,
                    pe.comentario ,
                    ei.status_id ,
                    ei.documento_id
                FROM
                    paquetes_eliminados pe,
                    exportaciones_importaciones ei
                WHERE
                    pe.tracking_number = ei.tracking_number
                    AND ei.documento_id = ?;`,
                [req.body.documento_id]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Deleted packages obtained!",
                    data: data
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //GET DELETED PACKAGES (ADMIN)
    app.post("/services-packages-deleted-admin", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    pe.id ,
                    pe.tracking_number ,
                    pe.descripcion ,
                    pe.fecha_carga_sistema ,
                    pe.categoria ,
                    pe.unidades ,
                    pe.peso_kg ,
                    pe.volumen_m3 ,
                    pe.precio_cont_usd ,
                    pe.comentario ,
                    ei.status_id ,
                    ei.documento_id
                FROM
                    paquetes_eliminados pe,
                    exportaciones_importaciones ei
                WHERE
                    pe.tracking_number = ei.tracking_number;`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Deleted packages obtained!",
                    data: data
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //GET DELETED PACKAGES COUNT
    app.post("/services-packages-deleted-count", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    count(pe.id) AS deleted_count
                FROM
                    paquetes_eliminados pe,
                    exportaciones_importaciones ei
                WHERE
                    pe.tracking_number = ei.tracking_number
                    AND ei.documento_id = ?;`,
                [req.body.documento_id]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Deleted packages obtained!",
                    data: Number(data[0].deleted_count)
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //GET DELETED PACKAGES COUNT (ADMIN)
    app.post("/services-packages-deleted-count-admin", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `SELECT
                    count(pe.id) AS deleted_count
                FROM
                    paquetes_eliminados pe;`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Deleted packages obtained!",
                    data: Number(data[0].deleted_count)
                });

            } else {
                res.json({
                    status: 2,
                    message: "Request failed"
                });
            }

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //RECOVER DELETED PACKAGE
    app.post("/services-package-deleted-recover", async (req, res) => {
        let connection = null;
        let currPackage = req.body;

        try {
            connection = await pool.getConnection();

            await connection.query("ROLLBACK;");
            //await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;");
            await connection.query("START TRANSACTION;");

            await connection.query(
                "INSERT INTO paquetes (id, tracking_number, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_usd, categoria) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);",
                [currPackage.id, currPackage.tracking_number, currPackage.descripcion, currPackage.fecha_carga_sistema, currPackage.unidades, currPackage.peso_kg, currPackage.volumen_m3, currPackage.precio_cont_usd, currPackage.categoria]
            );

            await connection.query(
                "DELETE FROM paquetes_eliminados WHERE id = ? AND tracking_number = ?;",
                [currPackage.id, currPackage.tracking_number]
            );

            await connection.query("COMMIT;");

            res.json({
                status: 0,
                message: "Package recovered!"
            });

        } catch (error) {
            connection = await pool.getConnection();
            await connection.query("ROLLBACK;");

            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    //DELETE DELETED PACKAGE
    app.post("/services-packages-deleted-delete", async (req, res) => {
        let connection = null;
        let currPackage = req.body;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "DELETE FROM paquetes_eliminados WHERE id = ? AND tracking_number = ?;",
                [currPackage.paquete_id, currPackage.tracking_number]
            );

            res.json({
                status: 0,
                message: "Package deleted!"
            });

        } catch (error) {
            res.json({
                status: 1,
                message: `${error}`
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });

    // FUNCTIONS

    function getOriginIP(req) {
        let ip = req.socket?.remoteAddress || "UNKNOWN";
        if (ip.startsWith("::ffff:")) {
            ip = ip.slice(7);
        }
        return ip;
    }

}