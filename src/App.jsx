import { useState } from 'react';
import { MainLayout } from './layouts/MainLayout';
import { Editor } from './features/editor/Editor';
import { AIAssistant } from './features/ai/AIAssistant';
import { Sparkles } from 'lucide-react';

function App() {
  const [isAIOpen, setIsAIOpen] = useState(false);

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto py-12 px-8 relative">
        <div className="mb-8 flex items-start justify-between">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Untitled Note"
              className="bg-transparent text-4xl font-bold text-white mb-2 w-full focus:outline-none placeholder-gray-600"
            />
            <p className="text-gray-400">Start writing or ask AI to help...</p>
          </div>

          <button
            onClick={() => setIsAIOpen(true)}
            className="flex items-center gap-2 bg-blue-600/20 text-blue-400 px-3 py-1.5 rounded-full text-sm font-medium hover:bg-blue-600/30 transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask AI</span>
          </button>
        </div>

        <Editor />

        <AIAssistant
          isOpen={isAIOpen}
          onClose={() => setIsAIOpen(false)}
        />
      </div>
    </MainLayout>
  )
}

export default App
