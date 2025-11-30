import pool from '../config/database.js';

class Note {
    static async createTable() {
        const query = `
      CREATE TABLE IF NOT EXISTS notes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL DEFAULT 'Untitled Note',
        content TEXT,
        user_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;

        try {
            await pool.query(query);
            console.log('✅ Notes table created/verified');
        } catch (error) {
            console.error('❌ Error creating notes table:', error);
            throw error;
        }
    }

    static async findAll(userId) {
        const [rows] = await pool.query(
            'SELECT * FROM notes WHERE user_id = ? ORDER BY updated_at DESC',
            [userId]
        );
        return rows;
    }

    static async findById(id, userId) {
        const [rows] = await pool.query(
            'SELECT * FROM notes WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return rows[0];
    }

    static async create(noteData, userId) {
        const { title, content } = noteData;
        const [result] = await pool.query(
            'INSERT INTO notes (title, content, user_id) VALUES (?, ?, ?)',
            [title || 'Untitled Note', content || '', userId]
        );
        return this.findById(result.insertId, userId);
    }

    static async update(id, noteData, userId) {
        const { title, content } = noteData;
        await pool.query(
            'UPDATE notes SET title = ?, content = ? WHERE id = ? AND user_id = ?',
            [title, content, id, userId]
        );
        return this.findById(id, userId);
    }

    static async delete(id, userId) {
        const [result] = await pool.query(
            'DELETE FROM notes WHERE id = ? AND user_id = ?',
            [id, userId]
        );
        return result.affectedRows > 0;
    }
}

export default Note;
