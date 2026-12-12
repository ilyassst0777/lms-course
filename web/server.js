const express = require('express');
const { Pool } = require('pg');
const crypto = require('crypto');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connection to PostgreSQL (same database and table as the Java app)
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'lms_db',
  user: 'postgres',
  password: 'cisco'
});

// Check incoming data. Returns error text or null if everything is fine.
function validate(body) {
  if (!body || typeof body.title !== 'string' || body.title.trim() === '') {
    return 'title is required';
  }
  const credits = Number(body.credits);
  if (!Number.isInteger(credits) || credits < 0) {
    return 'credits must be a whole number >= 0';
  }
  return null;
}

// GET /items - list all courses
app.get('/items', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses ORDER BY title');
    res.json(result.rows);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// GET /items/:id - one course
app.get('/items/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM courses WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /items - create a course
app.post('/items', async (req, res) => {
  const error = validate(req.body);
  if (error) {
    return res.status(400).json({ error });
  }
  try {
    const id = crypto.randomUUID();
    const { title, description, credits, instructor } = req.body;
    const result = await pool.query(
      'INSERT INTO courses (id, title, description, credits, instructor) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [id, title.trim(), description || '', Number(credits), instructor || '']
    );
    res.status(201).json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PUT /items/:id - update a course
app.put('/items/:id', async (req, res) => {
  const error = validate(req.body);
  if (error) {
    return res.status(400).json({ error });
  }
  try {
    const { title, description, credits, instructor } = req.body;
    const result = await pool.query(
      'UPDATE courses SET title = $1, description = $2, credits = $3, instructor = $4 WHERE id = $5 RETURNING *',
      [title.trim(), description || '', Number(credits), instructor || '', req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json(result.rows[0]);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// DELETE /items/:id - delete a course
app.delete('/items/:id', async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM courses WHERE id = $1 RETURNING id', [req.params.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Course not found' });
    }
    res.json({ deleted: req.params.id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log('Server started: http://localhost:' + PORT);
});