import { useState, useEffect } from 'react';
import { MainLayout } from '../layouts/MainLayout';
import { Editor } from '../features/editor/Editor';
import { AIAssistant } from '../features/ai/AIAssistant';
import { Sparkles, Check, Loader2, StickyNote } from 'lucide-react';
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
                <div className="flex items-center justify-center h-full bg-white">
                    <div className="text-center max-w-md px-6">
                        <div className="w-20 h-20 mx-auto mb-6 rounded-lg bg-[#0078d4] flex items-center justify-center shadow-lg">
                            <StickyNote className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-3xl font-semibold mb-3 text-[#323130]">
                            Welcome to AI Notebook
                        </h1>
                        <p className="text-[#605e5c] mb-8">
                            Create your first note and start organizing your ideas
                        </p>
                        <button
                            onClick={handleCreateNewNote}
                            className="btn-onenote px-8 py-3 rounded font-semibold"
                        >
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
                <div className="bg-white border-b border-[#e1dfdd] px-6 py-3 flex items-center justify-between">
                    <div className="flex-1">
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Untitled Note"
                            className="bg-transparent text-2xl font-semibold text-[#323130] w-full focus:outline-none placeholder-[#a19f9d]"
                        />
                        <div className="flex items-center gap-2 text-xs text-[#605e5c] mt-1">
                            <span>{new Date(currentNote.updated_at).toLocaleString()}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1.5">
                                {isSaving ? (
                                    <>
                                        <Loader2 className="w-3 h-3 animate-spin" />
                                        <span>Saving...</span>
                                    </>
                                ) : saved ? (
                                    <>
                                        <Check className="w-3 h-3 text-[#107c10]" />
                                        <span className="text-[#107c10]">Saved</span>
                                    </>
                                ) : (
                                    <span>Unsaved changes</span>
                                )}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsAIOpen(true)}
                        className="btn-onenote px-4 py-2 rounded font-medium flex items-center gap-2 text-sm ml-4"
                    >
                        <Sparkles className="w-4 h-4" />
                        Ask AI
                    </button>
                </div>

                {/* Editor Container */}
                <div className="flex-1 overflow-auto">
                    <div className="max-w-5xl mx-auto">
                        <div className="page-container m-6 rounded">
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
