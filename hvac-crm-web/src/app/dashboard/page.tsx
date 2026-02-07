"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useJobs, useCustomers } from "@/hooks/useFirestore";
import CustomerForm from "@/components/CustomerForm";
import JobList from "@/components/JobList";
import CustomerList from "@/components/CustomerList";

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
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-orange-600 border-t-transparent animate-spin" />
            </div>
        );
    }

    const handleLogout = () => {
        signOut(auth);
    };

    return (
        <div className="min-h-screen bg-black text-white p-8 font-mono">
            {/* Radical Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 border-b-2 border-gray-800 pb-8">
                <div>
                    <h1 className="text-6xl font-black uppercase tracking-tighter">
                        Control<span className="text-orange-600">.</span>Tower
                    </h1>
                    <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mt-2">
                        HVAC & Plumbing Logistics Node
                    </p>
                </div>
                <div className="mt-8 md:mt-0 flex items-center gap-8">
                    <div className="text-right">
                        <div className="text-[10px] text-gray-500 uppercase">Active Session</div>
                        <div className="text-sm font-bold">{user.email}</div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="border-2 border-white px-6 py-2 hover:bg-white hover:text-black transition-all text-xs font-black uppercase"
                    >
                        Terminal.Exit()
                    </button>
                </div>
            </header>

            <main className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Left column: Jobs & Stats */}
                <div className="md:col-span-8 space-y-8">
                    <section className="bg-gray-900/50 border-l-8 border-orange-600 p-8">
                        <h2 className="text-2xl font-bold mb-8 uppercase tracking-tight">Active Maintenance Protocol</h2>
                        <JobList />
                    </section>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-orange-600 p-8 flex flex-col justify-between h-56">
                            <div className="text-5xl font-black">{customers.length}</div>
                            <div>
                                <div className="font-bold uppercase text-[10px]">Registered Clients</div>
                                <div className="text-[9px] opacity-80 uppercase mt-1">Global Registry</div>
                            </div>
                        </div>
                        <div className="bg-white text-black p-8 flex flex-col justify-between h-56">
                            <div className="text-5xl font-black">{jobs.filter(j => j.status !== 'completed').length}</div>
                            <div>
                                <div className="font-bold uppercase text-[10px]">Pending.Jobs</div>
                                <div className="text-[9px] opacity-80 uppercase mt-1">Field Stack</div>
                            </div>
                        </div>
                        <div className="bg-gray-800 p-8 flex flex-col justify-between h-56">
                            <div className="text-5xl font-black">{jobs.filter(j => j.status === 'completed').length}</div>
                            <div>
                                <div className="font-bold uppercase text-[10px]">Cycles.Completed</div>
                                <div className="text-[9px] opacity-80 uppercase mt-1">History Ledger</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right column: Customer Management & Notifications */}
                <div className="md:col-span-4 space-y-8">
                    <section className="border-2 border-gray-800 p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xs font-black uppercase tracking-widest text-orange-600 underline">Database.Index</h3>
                            <button
                                onClick={() => setShowCustomerForm(true)}
                                className="text-[10px] bg-white text-black px-2 py-1 font-bold hover:bg-orange-600 hover:text-white transition-colors uppercase"
                            >
                                + ADD_CLIENT
                            </button>
                        </div>
                        <CustomerList />
                    </section>

                    <section className="border-2 border-gray-800 p-6">
                        <h3 className="text-xs font-black uppercase tracking-widest text-orange-600 mb-6 underline">System Logs</h3>
                        <ul className="space-y-4">
                            <li className="text-[9px] border-b border-gray-800 pb-2 flex justify-between">
                                <span className="text-gray-500">[ 19:30 ]</span>
                                <span className="text-green-500 uppercase">AUTH_SESSION_VERIFIED</span>
                            </li>
                            <li className="text-[9px] border-b border-gray-800 pb-2 flex justify-between">
                                <span className="text-gray-500">[ 18:45 ]</span>
                                <span className="text-gray-400 uppercase">FIRESTORE_SYNC_ACTIVE</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </main>

            {showCustomerForm && <CustomerForm onClose={() => setShowCustomerForm(false)} />}
        </div>
    );
}
