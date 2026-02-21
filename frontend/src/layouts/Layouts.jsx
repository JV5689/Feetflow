import React from 'react';
import { Sidebar, TopNavbar } from '../components/Layout';

export function DashboardLayout({ children }) {
    return (
        <div className="min-h-screen bg-[var(--color-bg-dark)]">
            <Sidebar />
            <div className="ml-64">
                <TopNavbar />
                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}

export function AuthLayout({ children }) {
    return (
        <div className="min-h-screen bg-[var(--color-bg-dark)] flex items-center justify-center p-6 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.15),transparent_50%)]">
            {children}
        </div>
    );
}
