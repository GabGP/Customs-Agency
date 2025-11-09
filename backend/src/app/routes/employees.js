const pool = require("../../config/database");

module.exports = (app) => {

    // VALIDATE EMPLOYEE
    app.post("/validate-employee", async (req, res) => {
        let connection = null;

        try {
            connection = await pool.getConnection();
            const employee_status = await connection.query(
                `SELECT e.activo
                FROM usuarios u, empleados e
                WHERE u.id = e.usuario_id
                AND e.empleado_id = ?
                AND u.documento_id = ?`,
                [req.body.empleado_id, req.body.documento_id]
            );

            if (employee_status != "") {

                if (employee_status == 1) {

                    res.json({
                        existencia: true,
                        activo: true,
                        mensaje: "Este empleado existe y esta activo."
                    });

                } else {

                    res.json({
                        existencia: true,
                        activo: false,
                        mensaje: "Este empleado existe, pero esta inactivo."
                    });

                }


            } else {
                res.json({
                    existencia: false,
                    activo: false,
                    mensaje: "Este empleado no existe."
                });
            }

        } catch (error) {

            res.json({
                existencia: false,
                activo: false,
                mensaje: "`${error}`"
            });

        } finally {
            if (connection) {
                connection.release();
            }
        }

    });


}