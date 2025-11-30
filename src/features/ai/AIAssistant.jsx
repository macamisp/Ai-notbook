import { useState } from 'react';
import { Sparkles, X, Send } from 'lucide-react';
import { aiService } from '../../services/aiService';
import { useEditorStore } from '../../store/editorStore';

export function AIAssistant({ isOpen, onClose }) {
    const [prompt, setPrompt] = useState('');
    const [response, setResponse] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!prompt.trim()) return;

        setIsLoading(true);
        try {
            const result = await aiService.generateText(prompt);
            setResponse(result);
        } catch (error) {
            console.error('AI Error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-y-0 right-0 w-80 bg-gray-900 border-l border-gray-800 shadow-2xl flex flex-col z-50">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-400">
                    <Sparkles className="w-5 h-5" />
                    <span className="font-bold">AI Assistant</span>
                </div>
                <button onClick={onClose} className="text-gray-400 hover:text-white">
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {response && (
                    <div className="bg-gray-800 rounded-lg p-3 text-sm text-gray-200">
                        <p className="mb-2">{response}</p>
                        <button
                            onClick={() => {
                                useEditorStore.getState().insertText(response)
                                onClose()
                            }}
                            className="text-xs text-blue-400 hover:text-blue-300 font-medium"
                        >
                            Insert into note
                        </button>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-gray-800">
                <form onSubmit={handleSubmit} className="relative">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ask AI to write something..."
                        className="w-full bg-gray-800 text-sm text-white pl-4 pr-10 py-3 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-blue-500 hover:text-blue-400 disabled:opacity-50"
                    >
                        <Send className="w-4 h-4" />
                    </button>
                </form>
            </div>
        </div>
    );
}
