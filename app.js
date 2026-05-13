const express = require('express');
const path = require('path');
const conexion = require('./db');

const app = express();
const PORT = 3000;

async function inicializarContadores() {
    await conexion.query(
        'CREATE TABLE IF NOT EXISTS contador (id INT PRIMARY KEY, valor INT NOT NULL)'
    );

    await conexion.query(
        'INSERT IGNORE INTO contador (id, valor) VALUES (1, 0), (2, 0), (3, 0)'
    );
}

app.use(express.static(path.join(__dirname, 'public')));

app.get('/contador', async (req, res) => {
    const [filas] = await conexion.query('SELECT id, valor FROM contador ORDER BY id ASC');

    res.json(filas);
});

app.post('/contador/:id', async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);

    if (![1, 2, 3].includes(id)) {
        return res.status(400).json({ error: 'Id de contador invalido' });
    }

    await conexion.query('UPDATE contador SET valor = valor + 1 WHERE id = ?', [id]);
    const [filas] = await conexion.query('SELECT id, valor FROM contador WHERE id = ?', [id]);
    return res.json(filas[0]);
});

app.post('/contador/:id/restar', async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);

    if (![1, 2, 3].includes(id)) {
        return res.status(400).json({ error: 'Id de contador invalido' });
    }

    await conexion.query('UPDATE contador SET valor = valor - 1 WHERE id = ?', [id]);
    const [filas] = await conexion.query('SELECT id, valor FROM contador WHERE id = ?', [id]);
    return res.json(filas[0]);
});

app.post('/contador/:id/reset', async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);

    if (![1, 2, 3].includes(id)) {
        return res.status(400).json({ error: 'Id de contador invalido' });
    }

    await conexion.query('UPDATE contador SET valor = 0 WHERE id = ?', [id]);
    const [filas] = await conexion.query('SELECT id, valor FROM contador WHERE id = ?', [id]);
    return res.json(filas[0]);
});

app.post('/contador/:id/aleatorio', async (req, res) => {
    const id = Number.parseInt(req.params.id, 10);

    if (![1, 2, 3].includes(id)) {
        return res.status(400).json({ error: 'Id de contador invalido' });
    }

    const valorAleatorio = Math.floor(Math.random() * 101);
    await conexion.query('UPDATE contador SET valor = ? WHERE id = ?', [valorAleatorio, id]);
    const [filas] = await conexion.query('SELECT id, valor FROM contador WHERE id = ?', [id]);
    return res.json(filas[0]);
});

async function iniciarServidor() {
    await inicializarContadores();

    app.listen(PORT, () => {
        console.log("Servidor listo en localhost:" + PORT);
    });
}

iniciarServidor().catch((error) => {
    console.error("Error al iniciar el servidor:", error.message);
    process.exit(1);
});