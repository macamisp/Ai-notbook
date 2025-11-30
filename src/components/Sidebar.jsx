import { useEffect } from 'react';
import { StickyNote, Plus, Search, Trash2, FileText, Clock, LogOut } from 'lucide-react';
import { useNotesStore } from '../store/notesStore';
import { useAuthStore } from '../store/authStore';

export function Sidebar() {
    const { notes, currentNote, fetchNotes, createNote, setCurrentNote, deleteNote } = useNotesStore();
    const { user, logout } = useAuthStore();

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    const handleCreateNote = async () => {
        try {
            await createNote({ title: 'Untitled Note', content: '<p>Start writing...</p>' });
        } catch (error) {
            console.error('Failed to create note:', error);
        }
    };

    const handleDeleteNote = async (e, noteId) => {
        e.stopPropagation();
        if (confirm('Delete this note?')) {
            try {
                await deleteNote(noteId);
            } catch (error) {
                console.error('Failed to delete note:', error);
            }
        }
    };

    return (
        <aside className="w-80 onenote-sidebar flex flex-col h-screen">
            {/* Header */}
            <div className="p-5 border-b border-purple-100">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg">
                        <StickyNote className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-lg font-bold gradient-text" style={{ fontFamily: 'Outfit, sans-serif' }}>AI Notebook</h1>
                        <p className="text-xs text-gray-500 truncate">{user?.name || 'User'}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="p-2 hover:bg-purple-50 rounded-lg transition-all duration-200 group"
                        title="Logout"
                    >
                        <LogOut className="w-4 h-4 text-gray-500 group-hover:text-purple-600 transition-colors" />
                    </button>
                </div>

                {/* New Note Button */}
                <button
                    onClick={handleCreateNote}
                    className="w-full btn-onenote px-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 text-sm"
                >
                    <Plus className="w-4 h-4" />
                    New Note
                </button>
            </div>

            {/* Search */}
            <div className="px-4 py-4 border-b border-purple-100">
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        className="w-full search-input text-sm text-gray-800 pl-10 pr-3 py-2.5 placeholder-gray-400"
                    />
                </div>
            </div>

            {/* Notes List */}
            <nav className="flex-1 overflow-y-auto p-3">
                {notes.length === 0 ? (
                    <div className="text-center py-16 px-4">
                        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-100 to-indigo-100 flex items-center justify-center">
                            <FileText className="w-8 h-8 text-purple-400" />
                        </div>
                        <p className="text-sm text-gray-700 font-semibold mb-1">No notes yet</p>
                        <p className="text-xs text-gray-500">Create your first note to get started</p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                onClick={() => setCurrentNote(note)}
                                className={`group note-card px-4 py-3 cursor-pointer ${currentNote?.id === note.id ? 'active' : ''
                                    }`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1 min-w-0">
                                        <p className={`font-semibold truncate text-sm mb-1.5 ${currentNote?.id === note.id
                                                ? 'text-purple-600'
                                                : 'text-gray-800'
                                            }`}>
                                            {note.title || 'Untitled'}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                            <Clock className="w-3 h-3" />
                                            <span>
                                                {new Date(note.updated_at).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: 'numeric',
                                                    year: 'numeric'
                                                })}
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={(e) => handleDeleteNote(e, note.id)}
                                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-red-50 rounded-lg transition-all duration-200"
                                        title="Delete note"
                                    >
                                        <Trash2 className="w-4 h-4 text-red-500" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </nav>
        </aside>
    );
}
