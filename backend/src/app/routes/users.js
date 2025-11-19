const pool = require("../../config/database");

module.exports = (app) => {

    // SIGNUP
    app.post("/signup", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query(
                "INSERT INTO usuarios (nombre, apellido, pais, documento_id, telefono, correo, codigo, rol) VALUES (?, ?, ?, ?, ?, ?, SHA2(?, 256), 2)",
                [
                    req.body.nombre,
                    req.body.apellido,
                    req.body.pais,
                    req.body.documento_id,
                    req.body.telefono,
                    req.body.correo,
                    req.body.codigo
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
            const user = await connection.query(`SELECT id, nombre, apellido, pais, documento_id, telefono, correo, rol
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
    app.post("/account-information", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT id, nombre, apellido, pais, documento_id, telefono, correo, rol
                                                FROM usuarios
                                                WHERE id = ?`,
                [req.body.id]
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
    app.post("/account-update", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE usuarios SET nombre = ?, apellido = ?, pais = ?, telefono = ? WHERE id = ?",
                [req.body.nombre, req.body.apellido, req.body.pais, req.body.telefono, req.body.id]);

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
    app.post("/account-login-update", async (req, res) => {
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

            await connection.query("ROLLBACK;");
            //await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;");
            await connection.query("START TRANSACTION;");

            let user = await connection.query("SELECT documento_id FROM usuarios WHERE id = ?",
                [req.body.id]);

            let services = await connection.query("SELECT tracking_number FROM exportaciones_importaciones WHERE documento_id = ?",
                [user[0].documento_id]);

            for (let index = 0; index < services.length; index++) {
                const currService = services[index];

                await connection.query("DELETE FROM paquetes WHERE tracking_number = ?",
                    [currService.tracking_number]);

                await connection.query("DELETE FROM exportaciones_importaciones WHERE tracking_number = ?",
                    [currService.tracking_number]);

            }

            await connection.query("DELETE FROM usuarios WHERE id = ?",
                [req.body.id]);

            await connection.query("COMMIT;");

            res.json({
                status: 0,
                message: "Account has been deleted!"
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

    // CHECKS IF THE USER IS REGISTERED
    app.post("/user-verification", async (req, res) => {
        let connection = null;
        let originIP = getOriginIP(req);

        try {
            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_duca_submition (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [originIP, req.headers.host, "Checking DUI", "Request", req.body]
            );

            const data = await connection.query(`SELECT id, nombre, apellido, pais, documento_id, telefono, correo, rol
                                                FROM usuarios
                                                WHERE documento_id = ?`,
                [req.body.DUI]
            );

            if (data != "") {

                await connection.query(
                    "INSERT INTO logs_duca_submition (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Checking DUI", "Response", {
                        status: 1,
                        message: "This DUI is associated with a customer!"
                    }]
                );

                res.json({
                    status: 1,
                    message: "This DUI is associated with a customer!"
                });

            } else {

                await connection.query(
                    "INSERT INTO logs_duca_submition (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                    [req.headers.host, originIP, "Checking DUI", "Response", {
                        status: 2,
                        message: "This DUI is not associated with a customer."
                    }]
                );

                res.json({
                    status: 2,
                    message: "This DUI is not associated with a customer."
                });

            }

        } catch (error) {

            await connection.query(
                "INSERT INTO logs_duca_submition (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.headers.host, originIP, "Checking DUI", "Response", {
                    status: 0,
                    message: `${error}`
                }]
            );

            res.json({
                status: 0,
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