import { useEffect } from 'react';
import { Book, Plus, Settings, Search, Trash2, FileText } from 'lucide-react';
import { useNotesStore } from '../store/notesStore';

export function Sidebar() {
    const { notes, currentNote, fetchNotes, createNote, setCurrentNote, deleteNote } = useNotesStore();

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
        if (confirm('Are you sure you want to delete this note?')) {
            try {
                await deleteNote(noteId);
            } catch (error) {
                console.error('Failed to delete note:', error);
            }
        }
    };

    return (
        <aside className="w-72 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 border-r border-gray-800/50 flex flex-col h-screen backdrop-blur-xl">
            {/* Header */}
            <div className="p-5 flex items-center gap-3 border-b border-gray-800/50 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg shadow-blue-500/20">
                    <Book className="w-5 h-5 text-white" />
                </div>
                <div>
                    <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                        AI Notebook
                    </span>
                    <p className="text-xs text-gray-500">Smart note-taking</p>
                </div>
            </div>

            {/* New Note Button */}
            <div className="p-4">
                <button
                    onClick={handleCreateNote}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white p-3 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-[0.98]"
                >
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">New Note</span>
                </button>
            </div>

            {/* Search */}
            <div className="px-4 pb-3">
                <div className="relative group">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        className="w-full bg-gray-800/50 text-sm text-gray-200 pl-10 pr-3 py-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:bg-gray-800 border border-gray-700/50 transition-all"
                    />
                </div>
            </div>

            {/* Notes List */}
            <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1 custom-scrollbar">
                {notes.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No notes yet</p>
                        <p className="text-xs mt-1">Create your first note!</p>
                    </div>
                ) : (
                    notes.map((note) => (
                        <div
                            key={note.id}
                            onClick={() => setCurrentNote(note)}
                            className={`group relative px-3 py-3 rounded-lg text-sm cursor-pointer transition-all duration-200 ${currentNote?.id === note.id
                                    ? 'bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-white border border-blue-500/30 shadow-lg shadow-blue-500/10'
                                    : 'text-gray-400 hover:bg-gray-800/50 hover:text-white border border-transparent'
                                }`}
                        >
                            <div className="flex items-start justify-between gap-2">
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium truncate">{note.title || 'Untitled'}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {new Date(note.updated_at).toLocaleDateString()}
                                    </p>
                                </div>
                                <button
                                    onClick={(e) => handleDeleteNote(e, note.id)}
                                    className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
                                >
                                    <Trash2 className="w-3.5 h-3.5 text-red-400" />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </nav>

            {/* Settings */}
            <div className="p-4 border-t border-gray-800/50 bg-gray-900/50">
                <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors w-full p-2 rounded-lg hover:bg-gray-800/50">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                </button>
            </div>
        </aside>
    );
}
