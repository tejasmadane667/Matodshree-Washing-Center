const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

async function createAdmin() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT
    });

    const [existing] = await connection.query('SELECT email FROM users WHERE email = "admin@carwash.com"');
    if (existing.length === 0) {
      await connection.query(
        'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
        ['Admin User', 'admin@carwash.com', '$2b$10$yO5x9/IfwD8kMB.oY0fSMe/g51w/jG7hU4H8/S1gX2.uRzP6gY2pG', '1234567890', 'admin']
      );
      console.log('Admin user created successfully! (Email: admin@carwash.com / Password: Admin@123)');
    } else {
      console.log('Admin user already exists.');
    }
    await connection.end();
  } catch (err) {
    console.error('Error:', err);
  }
}

createAdmin();
