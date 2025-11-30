import pool from '../config/database.js';
import bcrypt from 'bcryptjs';

class User {
    static async createTable() {
        const query = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

        try {
            await pool.query(query);
            console.log('✅ Users table created/verified');
        } catch (error) {
            console.error('❌ Error creating users table:', error);
            throw error;
        }
    }

    static async addUserIdToNotes() {
        try {
            // Check if user_id column exists
            const [columns] = await pool.query(
                "SHOW COLUMNS FROM notes LIKE 'user_id'"
            );

            if (columns.length === 0) {
                await pool.query(`
          ALTER TABLE notes 
          ADD COLUMN user_id INT,
          ADD FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        `);
                console.log('✅ Added user_id column to notes table');
            }
        } catch (error) {
            console.error('❌ Error adding user_id to notes:', error);
        }
    }

    static async findByEmail(email) {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    static async findById(id) {
        const [rows] = await pool.query(
            'SELECT id, name, email, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async create(userData) {
        const { name, email, password } = userData;

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const [result] = await pool.query(
            'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
            [name, email, hashedPassword]
        );

        return this.findById(result.insertId);
    }

    static async comparePassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
}

export default User;
