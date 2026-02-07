"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useJobs, useCustomers } from "@/hooks/useFirestore";
import CustomerForm from "@/components/CustomerForm";
import JobList from "@/components/JobList";
import CustomerList from "@/components/CustomerList";
import { StatCard } from "@/components/ui/StatCard";
import { RevenueEngine } from "@/components/ui/RevenueEngine";
import {
    Users,
    Calendar,
    TrendingUp,
    Activity,
    Plus
} from "lucide-react";

export default function DashboardPage() {
    const { user, loading } = useAuth();
    const router = useRouter();
    const { jobs } = useJobs();
    const { customers } = useCustomers();
    const [showCustomerForm, setShowCustomerForm] = useState(false);

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="min-h-screen bg-bg-primary flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-accent-primary border-t-transparent animate-spin rounded-full" />
            </div>
        );
    }

    const activeJobs = jobs.filter(j => j.status !== 'completed').length;
    const completedJobs = jobs.filter(j => j.status === 'completed').length;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Top Stats Row */}
            <div className="flex flex-wrap gap-6">
                <StatCard
                    title="Total Customers"
                    value={customers.length}
                    change="+12%"
                    trend="up"
                    icon={Users}
                    color="var(--accent-primary)"
                />
                <StatCard
                    title="Active Jobs"
                    value={activeJobs}
                    change={`+${activeJobs}`}
                    trend="up"
                    icon={Calendar}
                    color="var(--accent-purple)"
                />
                <StatCard
                    title="Revenue (MTD)"
                    value={`$${(completedJobs * 250).toLocaleString()}`}
                    change="+8%"
                    trend="up"
                    icon={TrendingUp}
                    color="var(--accent-secondary)"
                />
                <StatCard
                    title="System Health"
                    value="98%"
                    change="SECURE"
                    trend="up"
                    icon={Activity}
                    color="var(--accent-warning)"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Content Area */}
                <div className="lg:col-span-8 space-y-8">
                    <RevenueEngine />

                    <section className="card bg-bg-secondary/50 border-accent-primary/20">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Activity className="text-accent-primary" size={20} />
                            Active Maintenance Protocol
                        </h2>
                        <JobList />
                    </section>
                </div>

                {/* Sidebar Components Area */}
                <div className="lg:col-span-4 space-y-8">
                    <section className="card border-border-subtle bg-bg-secondary/30">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">Database Index</h3>
                            <button
                                onClick={() => setShowCustomerForm(true)}
                                className="flex items-center gap-1 text-[10px] bg-accent-primary text-white px-2 py-1 rounded font-bold hover:opacity-90 transition-all uppercase"
                            >
                                <Plus size={12} /> Add Client
                            </button>
                        </div>
                        <CustomerList />
                    </section>

                    <section className="card border-border-subtle bg-bg-secondary/30">
                        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">System Logs</h3>
                        <ul className="space-y-4 font-mono">
                            <li className="text-[10px] border-b border-border-subtle pb-2 flex justify-between">
                                <span className="text-gray-500">[ 10:35 ]</span>
                                <span className="text-accent-secondary uppercase">Session_Secure</span>
                            </li>
                            <li className="text-[10px] border-b border-border-subtle pb-2 flex justify-between">
                                <span className="text-gray-500">[ 10:32 ]</span>
                                <span className="text-accent-primary uppercase">Firestore_Link_v4</span>
                            </li>
                            <li className="text-[10px] border-b border-border-subtle pb-2 flex justify-between">
                                <span className="text-gray-500">[ 09:45 ]</span>
                                <span className="text-gray-400 uppercase">Handshake_Field_Node</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>

            {showCustomerForm && <CustomerForm onClose={() => setShowCustomerForm(false)} />}
        </div>
    );
}
