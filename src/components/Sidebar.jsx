import { Book, Plus, Settings, Search } from 'lucide-react';

export function Sidebar() {
    return (
        <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col h-screen">
            <div className="p-4 flex items-center gap-2 border-b border-gray-800">
                <Book className="w-6 h-6 text-blue-500" />
                <span className="font-bold text-lg tracking-tight">AI Notebook</span>
            </div>

            <div className="p-4">
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg flex items-center justify-center gap-2 transition-colors">
                    <Plus className="w-4 h-4" />
                    <span>New Note</span>
                </button>
            </div>

            <div className="px-4 pb-2">
                <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search notes..."
                        className="w-full bg-gray-800 text-sm text-gray-200 pl-9 pr-3 py-2 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-1">
                {/* Mock Notes List */}
                {['Project Ideas', 'Meeting Notes', 'To-Do List'].map((note, i) => (
                    <a key={i} href="#" className="block px-3 py-2 rounded-md text-sm text-gray-400 hover:bg-gray-800 hover:text-white transition-colors">
                        {note}
                    </a>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <button className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                </button>
            </div>
        </aside>
    );
}
