const pool = require("../../config/database");

module.exports = (app) => {

    // NEW SERVICE
    app.post("/service-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO exportaciones_importaciones (tracking_number, documento_id, transporte, exp_imp, pais_origen, pais_destino, status_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
                [req.body.tracking_number, req.body.documento_id, req.body.transporte, req.body.exp_imp, req.body.pais_origen, req.body.pais_destino, req.body.status_id]);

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
    app.post("/service-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT tracking_number, documento_id, exp_imp, pais_origen, pais_destino, status_id FROM exportaciones_importaciones WHERE tracking_number = ?`, 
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

    // UPDATE SERVICE STATUS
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

    // DELETE SERVICE
    app.post("/service-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM exportaciones_importaciones WHERE tracking_number = ?",
                [req.body.tracking_number]);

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