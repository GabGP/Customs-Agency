const pool = require("../../config/database");

module.exports = (app) => {

    // NEW PACKAGE
    app.post("/package-add", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(
                "INSERT INTO paquetes (usuario_id, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_$, categoria) VALUES (?, ?, DATE_FORMAT(NOW(),'%Y%m%d'), ?, ?, ?, ?, ?)",
                [req.body.usuario_id, req.body.descripcion, req.body.unidades, req.body.peso_kg, req.body.volumen_m3, req.body.precio_cont_$, req.body.categoria]);

            res.json({
                status: 0,
                message: "Package succesfully added!",
                data: Number(data.insertId)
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

    // GET PACKAGES
    app.post("/packages-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, descripcion, fecha_carga_sistema, unidades, peso_kg, volumen_m3, precio_cont_$, categoria FROM paquetes WHERE usuario_id = ?`, 
                [req.body.usuario_id]);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Packages obtained!",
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

    // UPDATE PACKAGE
    app.post("/package-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE paquetes SET descripcion = ?, unidades = ?, peso_kg = ?, volumen_m3 = ?, precio_cont_$ = ?, categoria = ? WHERE id = ?",
                [req.body.descripcion, req.body.unidades, req.body.peso_kg, req.body.volumen_m3, req.body.precio_cont_$, req.body.categoria, req.body.id]);

            res.json({
                status: 0,
                message: "Package information succesfully updated!"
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
    app.post("/package-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM paquetes WHERE id = ?",
                [req.body.id]);

            res.json({
                status: 0,
                message: "Package has been deleted!"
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