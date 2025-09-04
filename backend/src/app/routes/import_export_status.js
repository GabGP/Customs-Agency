const pool = require("../../config/database");

module.exports = (app) => {

    // NEW STATUS
    app.post("/status-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO status_imp_exp (descripcion) VALUES (?)",
                [req.body.descripcion]);

            res.json({
                status: 0,
                message: "Status succesfully added!"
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

    // GET COUNTRIES
    app.post("/status", async (res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, descripcion FROM status_imp_exp`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Statuses obtained!",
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
    app.post("/status-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE status_imp_exp SET descripcion = ? WHERE id = ?",
                [req.body.descripcion, req.body.id]);

            res.json({
                status: 0,
                message: "Information succesfully updated!"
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

    // DELETE STATUS
    app.post("/status-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM status_imp_exp WHERE id = ?",
                [req.body.id]);

            res.json({
                status: 0,
                message: "Status has been deleted!"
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