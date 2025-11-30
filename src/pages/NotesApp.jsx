import { useState, useEffect } from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { Editor } from '../features/editor/Editor';
import { AIAssistant } from '../features/ai/AIAssistant';
import { Sparkles, Check, Loader2, StickyNote, Plus } from 'lucide-react';
import { useNotesStore } from '../store/notesStore';
import { useEditorStore } from '../store/editorStore';

export function NotesApp() {
    const [isAIOpen, setIsAIOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [saved, setSaved] = useState(true);

    const { currentNote, updateNote, createNote } = useNotesStore();
    const editor = useEditorStore((state) => state.editor);

    useEffect(() => {
        if (currentNote) {
            setTitle(currentNote.title || '');
            if (editor) {
                editor.commands.setContent(currentNote.content || '<p>Start writing...</p>');
            }
            setSaved(true);
        }
    }, [currentNote, editor]);

    useEffect(() => {
        if (!currentNote || !editor) return;

        const saveTimeout = setTimeout(async () => {
            const content = editor.getHTML();
            if (content !== currentNote.content || title !== currentNote.title) {
                setIsSaving(true);
                setSaved(false);
                try {
                    await updateNote(currentNote.id, { title, content });
                    setSaved(true);
                } catch (error) {
                    console.error('Failed to save:', error);
                } finally {
                    setIsSaving(false);
                }
            }
        }, 1000);

        return () => clearTimeout(saveTimeout);
    }, [title, editor, currentNote, updateNote]);

    const handleCreateNewNote = async () => {
        try {
            await createNote({ title: 'Untitled Note', content: '<p>Start writing...</p>' });
        } catch (error) {
            console.error('Failed to create note:', error);
        }
    };

    if (!currentNote) {
        return (
            <MainLayout>
                <div className="flex items-center justify-center h-full">
                    <div className="text-center max-w-md px-6">
                        <div className="w-24 h-24 mx-auto mb-8 rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-2xl animate-float glow-effect">
                            <StickyNote className="w-12 h-12 text-white" />
                        </div>
                        <h1 className="text-4xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            Welcome to AI Notebook
                        </h1>
                        <p className="text-gray-600 mb-10 text-lg">
                            Create your first note and start organizing your ideas with AI-powered assistance
                        </p>
                        <button
                            onClick={handleCreateNewNote}
                            className="btn-onenote px-8 py-4 rounded-xl font-semibold text-base inline-flex items-center gap-2"
                        >
                            <Plus className="w-5 h-5" />
                            Create Your First Note
                        </button>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="h-full flex flex-col">
                {/* Top Bar */}
                <div className="bg-white/80 backdrop-blur-md border-b border-purple-100 px-8 py-4 flex items-center justify-between shadow-sm">
                    <div className="flex-1">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Untitled Note"
                            className="bg-transparent text-3xl font-bold text-gray-800 w-full focus:outline-none placeholder-gray-300"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                        />
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-2">
                            <span>{new Date(currentNote.updated_at).toLocaleString()}</span>
                            <span>•</span>
                            <div className="flex items-center gap-2">
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-500" />
                                        <span className="text-purple-600 font-medium">Saving...</span>
                                    </>
                                ) : saved ? (
                                    <>
                                        <Check className="w-3.5 h-3.5 text-green-500" />
                                        <span className="text-green-600 font-medium">Saved</span>
                                    </>
                                ) : (
                                    <span className="text-orange-500 font-medium">Unsaved changes</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsAIOpen(true)}
                        className="btn-onenote px-5 py-2.5 rounded-xl font-semibold flex items-center gap-2 text-sm ml-6 glow-effect"
                    >
                        <Sparkles className="w-4 h-4" />
                        Ask AI
                    </button>
                </div>

                {/* Editor Container */}
                <div className="flex-1 overflow-auto">
                    <div className="max-w-5xl mx-auto">
                        <div className="page-container m-8">
                            <Editor />
                        </div>
                    </div>
                </div>

                <AIAssistant
                    isOpen={isAIOpen}
                    onClose={() => setIsAIOpen(false)}
                />
            </div>
        </MainLayout>
    );
}
