const pool = require("../../config/database");

module.exports = (app) => {

    // SIGNUP
    app.post("/signup", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO usuarios (nombre, apellido, pais, documento_id, telefono, correo, codigo, rol) VALUES (?, ?, ?, ?, ?, ?, SHA2(?, 256), ?)",
                [
                    req.body.nombre, 
                    req.body.apellido, 
                    req.body.pais, 
                    req.body.pais, 
                    req.body.documento_id,
                    req.body.telefono,
                    req.body.correo,
                    req.body.codigo,
                    req.body.rol
                ]);

            res.json({
                status: 0,
                message: "User succesfully created!"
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

    // LOGIN
    app.post("/auth", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const user = await connection.query(`SELECT id, nombre, apellido, pais, documento_id, telefono, correo, codigo, rol
                                                FROM usuarios
                                                WHERE correo = ? 
                                                AND codigo = SHA2(?, 256)`,
                                                [req.body.correo, req.body.codigo]
            );

            if (user != "") {
                res.json({
                    status: 0,
                    message: "Login successful!",
                    data: user
                });

            } else {
                res.json({
                    status: 2,
                    message: "Login failed"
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

    // GET USER INFO
    app.post("/account", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, nombre, apellido, pais, documento_id, telefono, correo, codigo, rol
                                                FROM usuarios
                                                WHERE correo = ?`,
                                                [req.body.correo]
            );

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Account obtained!",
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

    // UPDATE ACCOUNT INFORMATION
    app.post("/account-information", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE usuarios SET nombre = ?, apellido = ?, pais = ?, documento_id = ?, telefono = ? WHERE id = ?",
                [req.body.nombre, req.body.apellido, req.body.pais, req.body.documento_id, req.body.telefono, req.body.id]);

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

    // UPDATE ACCOUNT ROLE
    app.post("/account-role", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE usuarios SET rol = ? WHERE id = ?",
                [req.body.rol, req.body.id]);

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

    // UPDATE LOGIN INFORMATION
    app.post("/login-information", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
                
            if (req.body.password_ != "") {
                await connection.query("UPDATE usuarios SET correo = ?, codigo = SHA2(?, 256) WHERE id = ?",
                [req.body.correo, req.body.codigo, req.body.id]);
            } else {
                await connection.query("UPDATE usuarios SET correo = ? WHERE id = ?",
                [req.body.email, req.body.user_id]);
            }

            res.json({
                status: 0,
                message: "Login information succesfully updated!"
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

    // DELETE ACCOUNT
    app.post("/account-delete", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("DELETE FROM usuarios WHERE id = ?",
                [req.body.id]);

            res.json({
                status: 0,
                message: "Account has been deleted!"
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