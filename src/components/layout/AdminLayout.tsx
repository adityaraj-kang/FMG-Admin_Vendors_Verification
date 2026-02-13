import { type ReactNode } from 'react';
import { Header } from './Header';

export const AdminLayout = ({ children }: { children: ReactNode }) => {
    return (
        <div className="app-container relative">
            {/* Terminal Background Effects */}
            <div className="terminal-grid" />
            <div className="scanline" />

            <Header />

            <main className="app-main pt-20 p-8 min-h-screen relative z-10">
                <div className="max-w-7xl mx-auto w-full">
                    {children}
                </div>
            </main>
        </div>
    );
};
