"use client";

import React from 'react';
import {
    LayoutDashboard,
    Users,
    Calendar,
    Settings,
    MessageSquare,
    TrendingUp,
    ShieldCheck,
    LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Sidebar: React.FC = () => {
    const pathname = usePathname();
    const { user } = useAuth();

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', href: '/dashboard' },
        { icon: <ShieldCheck size={20} />, label: 'Maintenance Hub', href: '#' },
        { icon: <Users size={20} />, label: 'Customers', href: '#' },
        { icon: <Calendar size={20} />, label: 'Scheduling', href: '#' },
        { icon: <MessageSquare size={20} />, label: 'Communication', href: '#' },
        { icon: <TrendingUp size={20} />, label: 'Analytics', href: '#' },
    ];

    return (
        <aside className="w-64 bg-bg-secondary border-r border-border-subtle p-6 flex flex-col min-h-screen hidden md:flex">
            <div className="mb-10 text-xl font-black font-heading tracking-tight italic">
                ANTIGRAVITY <span className="text-accent-primary">CRM</span>
            </div>

            <nav className="flex-1">
                <ul className="space-y-2">
                    {menuItems.map((item, idx) => {
                        const isActive = pathname === item.href;
                        return (
                            <li key={idx}>
                                <Link
                                    href={item.href}
                                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive
                                            ? 'bg-accent-primary/10 text-accent-primary'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {item.icon}
                                    {item.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="mt-auto pt-6 border-t border-border-subtle space-y-1">
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all">
                    <Settings size={20} />
                    Settings
                </button>
                <button
                    onClick={() => signOut(auth)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-accent-danger hover:bg-accent-danger/10 transition-all"
                >
                    <LogOut size={20} />
                    Sign Out
                </button>
            </div>
        </aside>
    );
};
