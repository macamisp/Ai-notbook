import { create } from 'zustand';
import { notesAPI } from '../services/notesAPI';

export const useNotesStore = create((set, get) => ({
    notes: [],
    currentNote: null,
    isLoading: false,
    error: null,

    // Fetch all notes
    fetchNotes: async () => {
        set({ isLoading: true, error: null });
        try {
            const notes = await notesAPI.getAllNotes();
            set({ notes, isLoading: false });
        } catch (error) {
            set({ error: error.message, isLoading: false });
        }
    },

    // Create new note
    createNote: async (noteData) => {
        set({ isLoading: true, error: null });
        try {
            const newNote = await notesAPI.createNote(noteData);
            set((state) => ({
                notes: [newNote, ...state.notes],
                currentNote: newNote,
                isLoading: false,
            }));
            return newNote;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    // Update note
    updateNote: async (id, noteData) => {
        set({ isLoading: true, error: null });
        try {
            const updatedNote = await notesAPI.updateNote(id, noteData);
            set((state) => ({
                notes: state.notes.map((note) =>
                    note.id === id ? updatedNote : note
                ),
                currentNote: updatedNote,
                isLoading: false,
            }));
            return updatedNote;
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    // Delete note
    deleteNote: async (id) => {
        set({ isLoading: true, error: null });
        try {
            await notesAPI.deleteNote(id);
            set((state) => ({
                notes: state.notes.filter((note) => note.id !== id),
                currentNote: null,
                isLoading: false,
            }));
        } catch (error) {
            set({ error: error.message, isLoading: false });
            throw error;
        }
    },

    // Set current note
    setCurrentNote: (note) => set({ currentNote: note }),
}));
