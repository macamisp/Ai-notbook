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
            <div className="p-4 border-b border-[#e1dfdd]">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 rounded bg-[#0078d4] flex items-center justify-center">
                        <StickyNote className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <h1 className="text-base font-semibold text-[#323130]">AI Notebook</h1>
                        <p className="text-xs text-[#605e5c] truncate">{user?.name || 'User'}</p>
                    </div>
                    <button
                        onClick={logout}
                        className="p-1.5 hover:bg-[#f3f2f1] rounded transition-colors"
                        title="Logout"
                    >
                        <LogOut className="w-4 h-4 text-[#605e5c]" />
                    </button>
                </div>

                {/* New Note Button */}
                <button
                    onClick={handleCreateNote}
                    className="w-full btn-onenote px-4 py-2.5 rounded font-medium flex items-center justify-center gap-2 text-sm"
                >
                    <Plus className="w-4 h-4" />
                    New Note
                </button>
            </div>

            {/* Search */}
            <div className="px-4 py-3 border-b border-[#e1dfdd]">
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#605e5c]" />
                    <input
                        type="text"
                        placeholder="Search notes"
                        className="w-full search-input text-sm text-[#323130] pl-9 pr-3 py-2 rounded placeholder-[#a19f9d]"
                    />
                </div>
            </div>

            {/* Notes List */}
            <nav className="flex-1 overflow-y-auto p-2">
                {notes.length === 0 ? (
                    <div className="text-center py-12 px-4">
                        <FileText className="w-12 h-12 mx-auto mb-3 text-[#c8c6c4]" />
                        <p className="text-sm text-[#605e5c] font-medium">No notes</p>
                        <p className="text-xs text-[#a19f9d] mt-1">Create a new note to get started</p>
                    </div>
                ) : (
                    <div className="space-y-1">
                        {notes.map((note) => (
                            <div
                                key={note.id}
                                onClick={() => setCurrentNote(note)}
                                className={`group note-card rounded px-3 py-2.5 cursor-pointer ${currentNote?.id === note.id ? 'active' : ''
                                    }`}
                            >
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1 min-w-0">
                                        <p className={`font-medium truncate text-sm mb-1 ${currentNote?.id === note.id ? 'text-[#0078d4]' : 'text-[#323130]'
                                            }`}>
                                            {note.title || 'Untitled'}
                                        </p>
                                        <div className="flex items-center gap-1.5 text-xs text-[#605e5c]">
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
                                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#f3f2f1] rounded transition-opacity"
                                    >
                                        <Trash2 className="w-3.5 h-3.5 text-[#a4262c]" />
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
