const pool = require("../../config/database");

module.exports = (app) => {

    // NEW COUNTRY
    app.post("/country-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO codigo_pais (nombre_pais, codigo_iso) VALUES (?, ?)",
                [req.body.nombre_pais, req.body.codigo_iso]);

            res.json({
                status: 0,
                message: "Country succesfully added!"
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

    // GET COUNTRIES ORDERED BY ISO CODE
    app.post("/countries", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, nombre_pais, codigo_iso FROM codigo_pais ORDER BY codigo_iso`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Countries obtained!",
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

    // GET COUNTRIES ORDERED BY NAME
    app.post("/countries-by-name", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, nombre_pais, codigo_iso FROM codigo_pais ORDER BY nombre_pais`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Countries obtained!",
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

    // UPDATE COUNTRY
    app.post("/country-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE codigo_pais SET nombre_pais = ?, codigo_iso = ? WHERE id = ?",
                [req.body.nombre_pais, req.body.codigo_iso, req.body.id]);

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

    // DELETE COUNTRY
    app.post("/country-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM codigo_pais WHERE id = ?",
                [req.body.id]);

            res.json({
                status: 0,
                message: "Country has been deleted!"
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