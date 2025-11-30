import { Sidebar } from '../components/Sidebar';

export function MainLayout({ children }) {
    return (
        <div className="flex h-screen onenote-layout overflow-hidden">
            <Sidebar />
            <main className="flex-1 overflow-auto bg-[#f3f2f1]">
                {children}
            </main>
        </div>
    );
}
