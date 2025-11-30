const API_URL = 'http://localhost:5000/api';

export const notesAPI = {
    // Get all notes
    getAllNotes: async () => {
        const response = await fetch(`${API_URL}/notes`);
        if (!response.ok) throw new Error('Failed to fetch notes');
        return response.json();
    },

    // Get single note
    getNoteById: async (id) => {
        const response = await fetch(`${API_URL}/notes/${id}`);
        if (!response.ok) throw new Error('Failed to fetch note');
        return response.json();
    },

    // Create new note
    createNote: async (noteData) => {
        const response = await fetch(`${API_URL}/notes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(noteData),
        });
        if (!response.ok) throw new Error('Failed to create note');
        return response.json();
    },

    // Update note
    updateNote: async (id, noteData) => {
        const response = await fetch(`${API_URL}/notes/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(noteData),
        });
        if (!response.ok) throw new Error('Failed to update note');
        return response.json();
    },

    // Delete note
    deleteNote: async (id) => {
        const response = await fetch(`${API_URL}/notes/${id}`, {
            method: 'DELETE',
        });
        if (!response.ok) throw new Error('Failed to delete note');
        return response.json();
    },
};
