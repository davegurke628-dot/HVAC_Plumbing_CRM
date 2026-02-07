import React from 'react';
import {
    TrendingUp,
    ArrowUpRight,
    TrendingDown,
    LucideIcon
} from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string | number;
    change: string;
    trend: 'up' | 'down';
    icon: LucideIcon;
    color: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, icon: Icon, color }) => (
    <div className="card glass-panel flex-1 min-w-[240px]">
        <div className="flex justify-between mb-4">
            <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${color}15`, color: color }}
            >
                <Icon size={20} />
            </div>
            <div
                className="flex items-center gap-1 text-xs"
                style={{ color: trend === 'up' ? 'var(--accent-secondary)' : 'var(--accent-danger)' }}
            >
                {change} {trend === 'up' ? <ArrowUpRight size={14} /> : <TrendingDown size={14} />}
            </div>
        </div>
        <h3 className="text-gray-400 text-sm font-medium mb-2">{title}</h3>
        <div className="text-2xl font-bold font-heading">{value}</div>
    </div>
);
