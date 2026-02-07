"use client";

import React, { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { useAuth } from '@/context/AuthContext';

interface LayoutProps {
    children: ReactNode;
}

export const DashboardLayout: React.FC<LayoutProps> = ({ children }) => {
    const { user } = useAuth();

    return (
        <div className="flex min-h-screen bg-bg-primary">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="mb-10 flex justify-between items-center">
                    <div>
                        <h1 className="text-gradient text-3xl font-black font-heading italic tracking-tight">
                            HVAC Office Terminal
                        </h1>
                        <p className="text-gray-400 text-sm font-mono mt-1">Management Dashboard & Real-time Logistics</p>
                    </div>
                    <div className="glass-panel px-4 py-2 flex items-center gap-4">
                        <span className="text-xs font-mono">
                            Status: <span className="text-accent-secondary uppercase font-bold">Online</span>
                        </span>
                        <div className="w-8 h-8 rounded-full bg-bg-tertiary border border-border-subtle overflow-hidden flex items-center justify-center">
                            <span className="text-[10px] uppercase font-bold">{user?.email?.[0] || 'U'}</span>
                        </div>
                    </div>
                </header>
                {children}
            </main>
        </div>
    );
};
