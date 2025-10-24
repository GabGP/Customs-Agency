const pool = require("../../config/database");

module.exports = (app) => {

    // NEW PACKAGE-SERVICE
    app.post("/package-service-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO exportaciones_importaciones_paquetes (tracking_number, paquete_id) VALUES (?, ?)",
                [req.body.tracking_number, req.body.paquete_id]);

            res.json({
                status: 0,
                message: "Package linked to servcice successfully!"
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

    // GET PACKAGE-SERVICE
    app.get("/package-service-get/:tracking_number/:usuario_id", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`select
                                                ei.documento_id ,
                                                ei.transporte ,
                                                ei.exp_imp,
                                                ei.pais_origen ,
                                                po.nombre_pais as nombre_pais_origen,
                                                po.codigo_iso as codigo_iso_origen,
                                                ei.pais_destino ,
                                                pd.nombre_pais as nombre_pais_destino,
                                                pd.codigo_iso as codigo_iso_destino,
                                                p.id as paquete_id,
                                                p.fecha_carga_sistema ,
                                                p.descripcion ,
                                                p.categoria ,
                                                p.unidades ,
                                                p.peso_kg ,
                                                p.volumen_m3 ,
                                                p.precio_cont_$,
                                                ei.status_id,
                                                sie.descripcion as status ,
                                                p.usuario_id
                                            from
                                                exportaciones_importaciones ei,
                                                exportaciones_importaciones_paquetes eip,
                                                paquetes p,
                                                status_imp_exp sie ,
                                                (
                                                select ei.tracking_number , cp.codigo_iso , cp.nombre_pais 
                                                from exportaciones_importaciones ei , codigo_pais cp 
                                                where ei.pais_origen = cp.id
                                                ) as po,
                                                (
                                                select ei.tracking_number , cp.codigo_iso , cp.nombre_pais 
                                                from exportaciones_importaciones ei , codigo_pais cp 
                                                where ei.pais_destino = cp.id
                                                ) as pd
                                            where
                                                eip.tracking_number = ei.tracking_number
                                                and p.id = eip.paquete_id
                                                and sie.id = ei.status_id 
                                                and ei.tracking_number = po.tracking_number
                                                and ei.tracking_number = pd.tracking_number
                                                and eip.tracking_number = ?
                                                and p.usuario_id = ?
                                                ;`, [req.params.tracking_number, req.params.usuario_id]);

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

    //GET PACKAGE-SERVICE ADMIN
    app.get("/package-service-get-admin/:tracking_number", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`select
                                                ei.documento_id ,
                                                ei.transporte ,
                                                ei.exp_imp,
                                                ei.pais_origen ,
                                                po.nombre_pais as nombre_pais_origen,
                                                po.codigo_iso as codigo_iso_origen,
                                                ei.pais_destino ,
                                                pd.nombre_pais as nombre_pais_destino,
                                                pd.codigo_iso as codigo_iso_destino,
                                                p.id as paquete_id,
                                                p.fecha_carga_sistema ,
                                                p.descripcion ,
                                                p.categoria ,
                                                p.unidades ,
                                                p.peso_kg ,
                                                p.volumen_m3 ,
                                                p.precio_cont_$,
                                                ei.status_id,
                                                sie.descripcion as status ,
                                                p.usuario_id
                                            from
                                                exportaciones_importaciones ei,
                                                exportaciones_importaciones_paquetes eip,
                                                paquetes p,
                                                status_imp_exp sie ,
                                                (
                                                select ei.tracking_number , cp.codigo_iso , cp.nombre_pais 
                                                from exportaciones_importaciones ei , codigo_pais cp 
                                                where ei.pais_origen = cp.id
                                                ) as po,
                                                (
                                                select ei.tracking_number , cp.codigo_iso , cp.nombre_pais 
                                                from exportaciones_importaciones ei , codigo_pais cp 
                                                where ei.pais_destino = cp.id
                                                ) as pd
                                            where
                                                eip.tracking_number = ei.tracking_number
                                                and p.id = eip.paquete_id
                                                and sie.id = ei.status_id 
                                                and ei.tracking_number = po.tracking_number
                                                and ei.tracking_number = pd.tracking_number
                                                and eip.tracking_number = ?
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

    // DELETE PACKAGES-SERVICE
    app.post("/package-service-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM exportaciones_importaciones_paquetes WHERE tracking_number = ?",
                [req.body.tracking_number]);

            res.json({
                status: 0,
                message: "Package service has been deleted!"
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
                `select ei.tracking_number , count(p.id) as packages_count, ei.exp_imp , po.codigo_iso as pais_origen, pd.codigo_iso as pais_destino , sie.descripcion as status
                from exportaciones_importaciones ei, exportaciones_importaciones_paquetes eip, paquetes p, status_imp_exp sie ,
                (
                    select ei.tracking_number , cp.codigo_iso 
                    from exportaciones_importaciones ei , codigo_pais cp 
                    where ei.pais_origen = cp.id
                ) as po,
                (
                    select ei.tracking_number , cp.codigo_iso 
                    from exportaciones_importaciones ei , codigo_pais cp 
                    where ei.pais_destino = cp.id
                ) as pd
                where eip.tracking_number = ei.tracking_number
                and p.id = eip.paquete_id 
                and ei.status_id = sie.id 
                and ei.tracking_number = po.tracking_number
                and ei.tracking_number = pd.tracking_number
                and p.usuario_id = ?
                group by ei.tracking_number 
                order by sie.descripcion asc;`,
                [req.body.usuario_id]);


            var newData = [];

            data.forEach(element => {
                var newJSON = {
                    tracking_number: element.tracking_number,
                    packages_count: Number(element.packages_count),
                    service_type: element.exp_imp,
                    pais_origen: element.pais_origen,
                    pais_destino: element.pais_destino,
                    status: element.status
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
                `select ei.tracking_number , count(p.id) as packages_count, ei.exp_imp , po.codigo_iso as pais_origen, pd.codigo_iso as pais_destino , sie.descripcion as status
                from exportaciones_importaciones ei, exportaciones_importaciones_paquetes eip, paquetes p, status_imp_exp sie ,
                (
                    select ei.tracking_number , cp.codigo_iso 
                    from exportaciones_importaciones ei , codigo_pais cp 
                    where ei.pais_origen = cp.id
                ) as po,
                (
                    select ei.tracking_number , cp.codigo_iso 
                    from exportaciones_importaciones ei , codigo_pais cp 
                    where ei.pais_destino = cp.id
                ) as pd
                where eip.tracking_number = ei.tracking_number
                and p.id = eip.paquete_id 
                and ei.status_id = sie.id 
                and ei.tracking_number = po.tracking_number
                and ei.tracking_number = pd.tracking_number
                group by ei.tracking_number 
                order by sie.descripcion asc;`);


            var newData = [];

            data.forEach(element => {
                var newJSON = {
                    tracking_number: element.tracking_number,
                    packages_count: Number(element.packages_count),
                    service_type: element.exp_imp,
                    pais_origen: element.pais_origen,
                    pais_destino: element.pais_destino,
                    status: element.status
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
}