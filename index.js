// Basic setup
const express = require('express')
const app = express()
const PORT = process.env.PORT || 3000
const mysql = require('mysql2')

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'))

app.get('/', (req, res) => {
  res.send('Hello World')
})

// Import kết nối
const db = require('./database');

app.get('/users', (req, res) => {
    db.query('SELECT * FROM category', (err, rows) => {
        if (err) return res.json({ error: err });

        res.json(rows);
    });
});

app.get('/categories', (req, res) => {
  db.query('SELECT * FROM category', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })
})

app.get('/blogs', (req, res) => {
  db.query('SELECT * FROM blog', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })
})

app.get('/details', (req, res) => {
  db.query('SELECT * FROM detail', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })  
})


app.get('/blog/:id', (req, res) => {
  const blogId = req.params.id;

  const sql = `
    SELECT DISTINCT b.blog_name, d.*
    FROM blogv1.blog b
    INNER JOIN blogv1.detail d 
        ON b.blog_id = d.blog_id
    WHERE b.blog_id = ?
  `;

  db.query(sql, [blogId], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});



// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})