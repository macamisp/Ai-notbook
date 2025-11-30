import { Sidebar } from '../components/Sidebar';

export function MainLayout({ children }) {
    return (
        <div className="flex h-screen bg-gray-950 text-gray-100 overflow-hidden font-sans">
            <Sidebar />
            <main className="flex-1 overflow-auto relative">
                {children}
            </main>
        </div>
    );
}
