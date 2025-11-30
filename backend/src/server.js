import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import notesRouter from './routes/notes.js';
import authRouter from './routes/auth.js';
import Note from './models/Note.js';
import User from './models/User.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRouter);
app.use('/api/notes', notesRouter);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'AI Notebook API is running' });
});

// Initialize database and start server
const startServer = async () => {
    try {
        // Create tables
        await User.createTable();
        await Note.createTable();
        await User.addUserIdToNotes();

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
            console.log(`📝 API endpoints available at http://localhost:${PORT}/api`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();
