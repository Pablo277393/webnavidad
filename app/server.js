const express = require('express');
const path = require('path');
const { Pool } = require('pg');


const app = express();
app.use(express.static(path.join(__dirname, 'public')));


const pool = new Pool({
host: process.env.DB_HOST || 'localhost',
port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
user: process.env.DB_USER || 'myuser',
password: process.env.DB_PASSWORD || 'mypassword',
database: process.env.DB_NAME || 'mydatabase',
});


app.get('/api/personas', async (req, res) => {
try {
const { rows } = await pool.query('SELECT id, nombre, edad, ciudad FROM personas ORDER BY id');
res.json(rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Error al leer personas' });
}
});


app.get('*', (req, res) => {
res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor web escuchando en http://localhost:${port}`));