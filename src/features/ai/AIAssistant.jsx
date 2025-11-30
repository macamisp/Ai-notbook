import { useState } from 'react';
import { Sparkles, X, Send, Loader2 } from 'lucide-react';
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
        <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-[#e1dfdd] shadow-xl flex flex-col z-50">
            {/* Header */}
            <div className="p-4 border-b border-[#e1dfdd]">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-[#0078d4] flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h2 className="font-semibold text-[#323130]">AI Assistant</h2>
                            <p className="text-xs text-[#605e5c]">Get help writing</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-[#605e5c] hover:text-[#323130] p-1.5 hover:bg-[#f3f2f1] rounded transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Response Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {isLoading && (
                    <div className="note-card p-3 rounded flex items-center gap-3">
                        <Loader2 className="w-4 h-4 text-[#0078d4] animate-spin" />
                        <span className="text-sm text-[#605e5c]">AI is thinking...</span>
                    </div>
                )}

                {response && !isLoading && (
                    <div className="note-card rounded p-4">
                        <p className="text-sm text-[#323130] leading-relaxed mb-3">{response}</p>
                        <button
                            onClick={() => {
                                useEditorStore.getState().insertText(response)
                                onClose()
                            }}
                            className="btn-onenote px-4 py-2 rounded text-sm font-medium"
                        >
                            Insert into note
                        </button>
                    </div>
                )}

                {!response && !isLoading && (
                    <div className="text-center py-12">
                        <Sparkles className="w-12 h-12 mx-auto mb-3 text-[#c8c6c4]" />
                        <p className="text-sm text-[#605e5c]">Ask me anything!</p>
                        <p className="text-xs text-[#a19f9d] mt-1">I'm here to help you write</p>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-[#e1dfdd]">
                <form onSubmit={handleSubmit} className="relative">
                    <input
                        type="text"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Ask AI..."
                        className="w-full search-input text-sm text-[#323130] pl-3 pr-10 py-2.5 rounded placeholder-[#a19f9d]"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !prompt.trim()}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-[#0078d4] hover:bg-[#106ebe] rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Send className="w-4 h-4 text-white" />
                    </button>
                </form>
            </div>
        </div>
    );
}
