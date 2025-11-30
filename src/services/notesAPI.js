import { useAuthStore } from '../store/authStore';

const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
    const authHeader = useAuthStore.getState().getAuthHeader();
    return {
        'Content-Type': 'application/json',
        ...authHeader,
    };
};

export const notesAPI = {
    // Get all notes
    getAllNotes: async () => {
        const response = await fetch(`${API_URL}/notes`, {
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to fetch notes');
        return response.json();
    },

    // Get single note
    getNoteById: async (id) => {
        const response = await fetch(`${API_URL}/notes/${id}`, {
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to fetch note');
        return response.json();
    },

    // Create new note
    createNote: async (noteData) => {
        const response = await fetch(`${API_URL}/notes`, {
            method: 'POST',
            headers: getHeaders(),
            body: JSON.stringify(noteData),
        });
        if (!response.ok) throw new Error('Failed to create note');
        return response.json();
    },

    // Update note
    updateNote: async (id, noteData) => {
        const response = await fetch(`${API_URL}/notes/${id}`, {
            method: 'PUT',
            headers: getHeaders(),
            body: JSON.stringify(noteData),
        });
        if (!response.ok) throw new Error('Failed to update note');
        return response.json();
    },

    // Delete note
    deleteNote: async (id) => {
        const response = await fetch(`${API_URL}/notes/${id}`, {
            method: 'DELETE',
            headers: getHeaders(),
        });
        if (!response.ok) throw new Error('Failed to delete note');
        return response.json();
    },
};
