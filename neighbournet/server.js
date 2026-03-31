import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database connection pool for XAMPP MySQL
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Default XAMPP has no password
  database: 'neighbournet_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Test DB Connection
pool.getConnection()
  .then(connection => {
    console.log('✅ Connected to MySQL database');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Error connecting to MySQL database:', err);
  });

// ==========================================
// API Endpoints
// ==========================================

// 1. POST /api/tools - Add a new tool
app.post('/api/tools', async (req, res) => {
  try {
    const { owner_id, title, fee, location, category, available } = req.body;
    
    const description = 'Added via website.';

    const [result] = await pool.execute(
      `INSERT INTO Tools (owner_id, title, description, category, daily_rate, is_available) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [owner_id || 2, title, description, category || 'Hardware', parseFloat(fee) || 0, available ? 1 : 0]
    );

    res.status(201).json({ message: 'Tool added successfully!', tool_id: result.insertId });
  } catch (error) {
    console.error('Error adding tool:', error);
    res.status(500).json({ error: 'Failed to add tool to database' });
  }
});

// 2. GET /api/tools - Fetch all tools
app.get('/api/tools', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT t.tool_id as id, t.title as name, t.category, t.daily_rate as fee, 
              t.is_available as available, u.first_name as owner, u.phone_number as phone, u.address as location,
              t.image_url, 4.5 as rating 
       FROM Tools t
       LEFT JOIN Users u ON t.owner_id = u.user_id
       ORDER BY t.created_at DESC`
    );

    // Map rows to include a working image fallback
    const tools = rows.map(t => ({
      ...t,
      image: (t.image_url && t.image_url.startsWith('http') && !t.image_url.includes('example.com')) 
        ? t.image_url 
        : `https://images.unsplash.com/photo-1581244276891-6a77d4981643?w=600&q=80` // Simple default image
    }));

    res.status(200).json(tools);
  } catch (error) {
    console.error('Error fetching tools:', error);
    res.status(500).json({ error: 'Failed to fetch tools' });
  }
});

// 3. GET /api/workers - Fetch all workers
app.get('/api/workers', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT w.worker_id as id, u.first_name as name, w.profession as skill, 
              u.address as location, w.is_available as available, 
              w.hourly_rate as fee, 4.8 as rating, 12 as reviews, u.profile_image_url
       FROM Workers w
       JOIN Users u ON w.user_id = u.user_id`
    );

    const workers = rows.map(w => ({
      ...w,
      avatar: (w.profile_image_url && w.profile_image_url.startsWith('http') && !w.profile_image_url.includes('example.com'))
        ? w.profile_image_url
        : `https://i.pravatar.cc/150?u=${w.id}` // Dynamic avatar
    }));

    res.status(200).json(workers);
  } catch (error) {
    console.error('Error fetching workers:', error);
    res.status(500).json({ error: 'Failed to fetch workers' });
  }
});

// 4. POST /api/users - Register a new user
app.post('/api/users', async (req, res) => {
  try {
    const { firstName, lastName, email, password, phoneNumber } = req.body;
    
    const [result] = await pool.execute(
      `INSERT INTO Users (first_name, last_name, email, password_hash, phone_number, role) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [firstName, lastName, email, password, phoneNumber || null, 'user']
    );

    res.status(201).json({ message: 'User registered successfully!', user_id: result.insertId });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ error: 'Email already exists!' });
    }
    console.error('Error adding user:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
});

// 5. POST /api/login - Authenticate user
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    const [rows] = await pool.execute(
      `SELECT user_id, first_name, role FROM Users WHERE email = ? AND password_hash = ?`,
      [email, password]
    );

    if (rows.length > 0) {
      const user = rows[0];
      res.status(200).json({ 
        message: 'Login successful!', 
        user_id: user.user_id, 
        first_name: user.first_name,
        role: user.role
      });
    } else {
      res.status(401).json({ error: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Error logging in:', error);
    res.status(500).json({ error: 'Failed to log in' });
  }
});

// Start Server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
