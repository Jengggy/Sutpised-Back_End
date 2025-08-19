const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');

const app = express();
const port = 3000;

// MySQL connection
const con = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'mydb'
});

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS
app.use(cors({ origin: 'http://localhost:5174', credentials: true }));

// Static folder for avatars
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

// JWT middleware
const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.status(403).json({ message: 'No token provided' });

  jwt.verify(token, 'secret_key', (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.user = decoded;
    next();
  });
};

// Signup
app.post('/signup', upload.single('avatar'), async (req, res) => {
  const { fname, lname, username, password, role } = req.body;
  const avatar = req.file?.filename || null;

  if (!fname || !lname || !username || !password || !role) {
    return res.status(400).json({ message: 'All fields required' });
  }

  const hashed = await bcrypt.hash(password, 10);

  const sql = 'INSERT INTO users (fname, lname, username, password, avatar, role) VALUES (?, ?, ?, ?, ?, ?)';
  con.query(sql, [fname, lname, username, hashed, avatar, role], (err) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ message: 'Username exists' });
      return res.status(500).json({ message: 'DB error', error: err });
    }
    res.status(201).json({ message: 'Signup successful' });
  });
});

// Login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM users WHERE username = ?';
  con.query(sql, [username], async (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    if (!results.length) return res.status(401).json({ message: 'Invalid credentials' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, 'secret_key', { expiresIn: '1h' });
    res.json({ token, user: { id: user.id, username: user.username, role: user.role, avatar: user.avatar } });
  });
});

// Get all users
app.get('/users', verifyToken, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Not authorized' });
  con.query('SELECT * FROM users', (err, results) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json(results);
  });
});

// Update user
app.put('/users/:id', verifyToken, (req, res) => {
  const { fname, lname, username } = req.body;
  const { id } = req.params;
  con.query('UPDATE users SET fname=?, lname=?, username=? WHERE id=?', [fname, lname, username, id], (err) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json({ message: 'User updated' });
  });
});

// Delete user
app.delete('/users/:id', verifyToken, (req, res) => {
  const { id } = req.params;
  con.query('DELETE FROM users WHERE id=?', [id], (err) => {
    if (err) return res.status(500).json({ message: 'DB error' });
    res.json({ message: 'User deleted' });
  });
});

app.listen(port, () => console.log(`Server running at http://localhost:${port}`));
