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
    app.post("/package-service-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT tracking_number, paquete_id FROM exportaciones_importaciones_paquetes WHERE tracking_number = ?`,
                [req.body.tracking_number]);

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
                message: "Package srvice has been deleted!"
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

    // GET ALL SERVICES
    app.post("/all-services-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                `select p.*, ei.*
                    from exportaciones_importaciones ei, exportaciones_importaciones_paquetes eip, paquetes p 
                    where p.usuario_id = ?;`,
                    [req.body.usuario_id]);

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
}