const pool = require("../../config/database");

module.exports = (app) => {

    // GET TAXES
    app.get("/taxes-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT idCategoria, Nombre, Impuesto FROM impuestos`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Taxes obtained!",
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

    // UPDATE TAXES
    app.post("/taxes-update", async (req, res) => {
        let connection = null;

        const TAXES = req.body;

        try {
            connection = await pool.getConnection();

            await connection.query("ROLLBACK;");
            //await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;");
            await connection.query("START TRANSACTION;");

            for (let index = 0; index < TAXES.length; index++) {
                const currTax = TAXES[index];

                data = await connection.query("SELECT * FROM impuestos WHERE idCategoria = ?",
                    [currTax.idCategoria]);

                if (data != "") {

                    await connection.query("UPDATE impuestos SET Nombre = ?, Impuesto = ? WHERE idCategoria = ?",
                        [currTax.Nombre, currTax.Impuesto, currTax.idCategoria]);

                } else {

                    await connection.query("INSERT INTO impuestos (Nombre,  Impuesto, idCategoria) VALUES (?, ?, ?)",
                        [currTax.Nombre, currTax.Impuesto, currTax.idCategoria]);

                }

            }

            await connection.query("COMMIT;");

            res.json({
                status: 0,
                message: "Information succesfully updated!"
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

    // GET TRANSPORT
    app.get("/transport-get", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT idTransporte, Nombre FROM transportes`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Modes of transport obtained!",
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

    // UPDATE TRANSPORT
    app.post("/transport-update", async (req, res) => {
        let connection = null;

        const TRANSPORT = req.body;

        try {
            connection = await pool.getConnection();

            await connection.query("ROLLBACK;");
            //await connection.query("SET TRANSACTION ISOLATION LEVEL REPEATABLE READ;");
            await connection.query("START TRANSACTION;");

            for (let index = 0; index < TRANSPORT.length; index++) {
                const currTransport = TRANSPORT[index];

                data = await connection.query("SELECT * FROM transportes WHERE idTransporte = ?",
                    [currTransport.idTransporte]);

                if (data != "") {

                    await connection.query("UPDATE transportes SET Nombre = ? WHERE idTransporte = ?",
                        [currTransport.Nombre, currTransport.idTransporte]);

                } else {

                    await connection.query("INSERT INTO transportes (Nombre, idTransporte) VALUES (?, ?)",
                       [currTransport.Nombre, currTransport.idTransporte]);

                }

            }

            await connection.query("COMMIT;");

            res.json({
                status: 0,
                message: "Information succesfully updated!"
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
}