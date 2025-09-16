const pool = require("../../config/database");

module.exports = (app) => {

    // NEW ROLE
    app.post("/role-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO rol (nombre_rol) VALUES (?)",
                [req.body.nombre_rol]);

            res.json({
                status: 0,
                message: "Role succesfully added!"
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

    // GET ROLES
    app.post("/roles", async (res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, nombre_rol FROM rol`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Roles obtained!",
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

    // UPDATE ROLE
    app.post("/role-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE rol SET nombre_rol = ? WHERE id = ?",
                [req.body.nombre_rol, req.body.id]);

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

    // DELETE ROLE
    app.post("/country-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM rol WHERE id = ?",
                [req.body.id]);

            res.json({
                status: 0,
                message: "Role has been deleted!"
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