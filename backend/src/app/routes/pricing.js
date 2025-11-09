const pool = require("../../config/database");

module.exports = (app) => {

    // GET PRICING
    app.get("/pricing", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const data = await connection.query(`SELECT precio_id, descripcion, cantidad FROM precio_servicio`);

            if (data != "") {
                res.json({
                    status: 0,
                    message: "Pricing obtained!",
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

    // UPDATE PRICING
    app.post("/pricing-update", async (req, res) => {
        let connection = null;
        console.log(req.body)

        try {
            connection = await pool.getConnection();
            await connection.query("UPDATE precio_servicio SET descripcion = ?, cantidad = ? WHERE precio_id = ?",
                [req.body.descripcion, req.body.cantidad, req.body.precio_id]);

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

}