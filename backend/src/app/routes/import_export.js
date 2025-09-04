const pool = require("../../config/database");

module.exports = (app) => {

    // NEW SERVICE
    app.post("/service-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO exportaciones_importaciones (codigo_paquete, pais_origen, pais_destino, tracking_number, status_id) VALUES (?, ?, ?, ?, ?)",
                [req.body.codigo_paquete, req.body.pais_origen, req.body.pais_destino, req.body.tracking_number, req.body.status_id]);

            res.json({
                status: 0,
                message: "Service succesfully added!"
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

    // GET SERVICE
    app.post("/packages", async (res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, codigo_paquete, pais_origen, pais_destino, tracking_number, status_id FROM exportaciones_importaciones WHERE tracking_number = ?`, 
                [req.body.tracking_number]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Service obtained!",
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

    // UPDATE STATUS
    app.post("/service-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE exportaciones_importaciones SET status_id = ? WHERE tracking_number = ?",
                [req.body.status_id, req.body.tracking_number]);

            res.json({
                status: 0,
                message: "Status succesfully updated!"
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

    // DELETE PACKAGE
    app.post("/service-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM exportaciones_importaciones WHERE id = ?",
                [req.body.id]);

            res.json({
                status: 0,
                message: "Service has been deleted!"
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
}