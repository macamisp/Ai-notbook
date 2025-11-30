import { useState, useEffect } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { Editor } from './features/editor/Editor';
import { AIAssistant } from './features/ai/AIAssistant';
import { Sparkles, Save, Check } from 'lucide-react';
import { useNotesStore } from './store/notesStore';
import { useEditorStore } from './store/editorStore';

function App() {
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(true);

  const { currentNote, updateNote, createNote } = useNotesStore();
  const editor = useEditorStore((state) => state.editor);

  // Load current note
  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title || '');
      if (editor) {
        editor.commands.setContent(currentNote.content || '<p>Start writing...</p>');
      }
      setSaved(true);
    }
  }, [currentNote, editor]);

  // Auto-save functionality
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
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/20">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Welcome to AI Notebook
            </h2>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Create your first note to get started with AI-powered note-taking
            </p>
            <button
              onClick={handleCreateNewNote}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-medium shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-200 hover:scale-105"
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
      <div className="max-w-4xl mx-auto py-8 px-8 relative">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between gap-4">
          <div className="flex-1">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Untitled Note"
              className="bg-transparent text-4xl font-bold text-white mb-3 w-full focus:outline-none placeholder-gray-600 border-b-2 border-transparent focus:border-blue-500/30 transition-colors pb-2"
            />
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <span>{new Date(currentNote.updated_at).toLocaleString()}</span>
              <span>•</span>
              <div className="flex items-center gap-1.5">
                {isSaving ? (
                  <>
                    <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse" />
                    <span className="text-yellow-500">Saving...</span>
                  </>
                ) : saved ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    <span className="text-green-500">Saved</span>
                  </>
                ) : (
                  <>
                    <div className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                    <span>Unsaved changes</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsAIOpen(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/30 hover:to-purple-600/30 text-blue-400 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 border border-blue-500/20 hover:border-blue-500/40 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI</span>
          </button>
        </div>

        {/* Editor */}
        <div className="prose-container">
          <Editor />
        </div>

        {/* AI Assistant */}
        <AIAssistant
          isOpen={isAIOpen}
          onClose={() => setIsAIOpen(false)}
        />
      </div>
    </MainLayout>
  );
}

export default App;
