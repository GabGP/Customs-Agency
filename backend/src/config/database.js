const mariadb = require("mariadb");
const pool = mariadb.createPool({
    host: "localhost",
    user:  "root",
    password: "",
    database: "eu_customs_agency",
    connectionLimit: 9
})

module.exports = pool;