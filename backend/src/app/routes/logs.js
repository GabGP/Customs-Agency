const pool = require("../../config/database");

module.exports = (app) => {

    // NEW REGISTRATION LOG
    app.post("/logs-registration", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_registration (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.body.origin, req.body.destination, req.body.action, req.body.type, req.body.message]
            );

            res.json({
                status: 0,
                message: "Log succesfully added!"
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

    // GET REGISTRATION LOGS
    app.post("/logs-registration-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT log_id, origin_ip, destination_ip, action, type, time, message FROM logs_registration ORDER BY time ASC`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Logs obtained!",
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

    // NEW VERIFICATION LOG
    app.post("/logs-verification", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_verification (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.body.origin, req.body.destination, req.body.action, req.body.type, req.body.message]
            );

            res.json({
                status: 0,
                message: "Log succesfully added!"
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

    // GET VERIFICATION LOGS
    app.post("/logs-verification-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT log_id, origin_ip, destination_ip, action, type, time, message FROM logs_verification ORDER BY time ASC`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Logs obtained!",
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

    // NEW DUCA SUBMITION LOG
    app.post("/logs-duca-submition", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_duca_submition (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.body.origin, req.body.destination, req.body.action, req.body.type, req.body.message]
            );

            res.json({
                status: 0,
                message: "Log succesfully added!"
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

    // GET DUCA SUBMITION LOGS
    app.post("/logs-duca-submition-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT log_id, origin_ip, destination_ip, action, type, time, message FROM logs_duca_submition ORDER BY time ASC`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Logs obtained!",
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

    // NEW PAYMENT LOG
    app.post("/logs-payment", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();

            await connection.query(
                "INSERT INTO logs_payment (origin_ip, destination_ip, action, type, message) VALUES (?, ?, ?, ?, ?);",
                [req.body.origin, req.body.destination, req.body.action, req.body.type, req.body.message]
            );

            res.json({
                status: 0,
                message: "Log succesfully added!"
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

    // GET PAYMENT LOGS
    app.post("/logs-payment-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT log_id, origin_ip, destination_ip, action, type, time, message FROM logs_payment ORDER BY time ASC`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Logs obtained!",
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

    // GET ROLE IP
    app.post("/role-ip-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT role_ip_id, ip, description FROM roles_ip`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "IPs obtained obtained!",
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