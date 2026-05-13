const mysql = require ("mysql2/promise");

const conexion = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "102030",
    database: "demo_contador",
    port: 3307
});

module.exports = conexion;
