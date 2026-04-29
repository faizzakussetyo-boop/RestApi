const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/*
    GET → ambil semua data mahasiswa
*/
app.get('/mahasiswa', (req, res) => {
    const sql = 'SELECT * FROM mahasiswa';
    db.query(sql, (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send('Error ambil data');
        } else {
            res.json(result);
        }
    });
});

/*
    POST → tambah data mahasiswa
*/
app.post('/mahasiswa', (req, res) => {
    const { nim, nama, jurusan } = req.body;

    const sql = 'INSERT INTO mahasiswa (nim, nama, jurusan) VALUES (?, ?, ?)';
    db.query(sql, [nim, nama, jurusan], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send('Error tambah data');
        } else {
            res.json({
                message: 'Data berhasil ditambahkan'
            });
        }
    });
});

/*
    (BONUS) DELETE → hapus data berdasarkan id
*/
app.delete('/mahasiswa/:id', (req, res) => {
    const id = req.params.id;

    const sql = 'DELETE FROM mahasiswa WHERE id = ?';
    db.query(sql, [id], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send('Error hapus data');
        } else {
            res.json({
                message: 'Data berhasil dihapus'
            });
        }
    });
});

/*
    (BONUS) PUT → update data
*/
app.put('/mahasiswa/:id', (req, res) => {
    const id = req.params.id;
    const { nim, nama, jurusan } = req.body;

    const sql = 'UPDATE mahasiswa SET nim=?, nama=?, jurusan=? WHERE id=?';
    db.query(sql, [nim, nama, jurusan, id], (err, result) => {
        if (err) {
            console.log(err);
            res.status(500).send('Error update data');
        } else {
            res.json({
                message: 'Data berhasil diupdate'
            });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});