import pool from '../config/database.js';

class Note {
    static async createTable() {
        const query = `
      CREATE TABLE IF NOT EXISTS notes (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL DEFAULT 'Untitled Note',
        content TEXT,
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

    static async findAll() {
        const [rows] = await pool.query(
            'SELECT * FROM notes ORDER BY updated_at DESC'
        );
        return rows;
    }

    static async findById(id) {
        const [rows] = await pool.query(
            'SELECT * FROM notes WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async create(noteData) {
        const { title, content } = noteData;
        const [result] = await pool.query(
            'INSERT INTO notes (title, content) VALUES (?, ?)',
            [title || 'Untitled Note', content || '']
        );
        return this.findById(result.insertId);
    }

    static async update(id, noteData) {
        const { title, content } = noteData;
        await pool.query(
            'UPDATE notes SET title = ?, content = ? WHERE id = ?',
            [title, content, id]
        );
        return this.findById(id);
    }

    static async delete(id) {
        const [result] = await pool.query(
            'DELETE FROM notes WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }
}

export default Note;
