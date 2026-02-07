import React from 'react';

export const RevenueEngine: React.FC = () => (
    <div className="card mt-8" style={{ background: 'linear-gradient(145deg, var(--bg-secondary), #1c2128)' }}>
        <div className="flex justify-between items-center mb-6">
            <div>
                <h2 className="text-xl font-bold mb-1">Maintenance Revenue Engine</h2>
                <p className="text-gray-400 text-sm italic font-mono">Strategic AI-driven growth metrics (Simulated)</p>
            </div>
            <button className="bg-accent-primary text-white px-5 py-2 rounded-lg font-bold text-sm shadow-lg shadow-accent-primary/20 hover:opacity-90 transition-all">
                Run Tune-up Campaign
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-panel p-6">
                <h4 className="text-gray-400 text-[10px] tracking-widest uppercase mb-4">Next 12mo Recurring Revenue</h4>
                <div className="text-3xl font-bold text-accent-secondary">$142,500.00</div>
                <div className="mt-4 w-full h-2 bg-bg-tertiary rounded-full relative overflow-hidden">
                    <div
                        className="h-full bg-accent-secondary rounded-full shadow-[0_0_10px_rgba(63,185,80,0.4)]"
                        style={{ width: '65%' }}
                    ></div>
                </div>
                <p className="mt-3 text-[10px] text-gray-500">65% of target goal ($220k)</p>
            </div>

            <div className="glass-panel p-6">
                <h4 className="text-gray-400 text-[10px] tracking-widest uppercase mb-4">Contract Maturity Hub</h4>
                <div className="space-y-2">
                    <div className="flex justify-between text-xs font-mono">
                        <span className="text-gray-400">High Value Lead</span>
                        <span className="text-accent-primary">12 Customers</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                        <span className="text-gray-400">Due for Tune-up</span>
                        <span className="text-accent-warning">48 Customers</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono">
                        <span className="text-gray-400">Expiring Soon</span>
                        <span className="text-accent-danger">14 Customers</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);
