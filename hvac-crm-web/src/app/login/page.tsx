"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.push("/dashboard");
        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unknown error occurred");
            }
        }
    };

    return (
        <div className="min-h-screen bg-black text-white flex flex-col md:flex-row font-mono">
            {/* Visual Side (Radical Design: 90/10 Asymmetry attempt) */}
            <div className="hidden md:flex md:w-1/4 bg-orange-600 p-12 flex-col justify-end border-r-4 border-white">
                <h1 className="text-8xl font-black tracking-tighter leading-none transform -rotate-1 origin-bottom-left">
                    HVAC<br />CRM
                </h1>
                <div className="mt-8 text-xs font-bold uppercase tracking-widest opacity-80">
                    Field-First Protocol v1.0
                </div>
            </div>

            {/* Form Side */}
            <div className="flex-1 flex items-center justify-start p-8 md:p-24 relative overflow-hidden">
                {/* Background Decorative Element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 blur-3xl rounded-full" />

                <div className="max-w-md w-full relative z-10">
                    <h2 className="text-4xl font-bold mb-1 border-b-8 border-orange-600 inline-block">
                        LOGIN
                    </h2>
                    <p className="text-gray-400 mb-12 text-sm uppercase tracking-widest mt-4">
                        Authorized Personnel Only
                    </p>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-tighter text-orange-600 mb-1">
                                Security Identifier (Email)
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-transparent border-2 border-gray-800 p-4 focus:border-orange-600 outline-none transition-colors text-lg"
                                placeholder="tech@hvac-service.com"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-[10px] font-black uppercase tracking-tighter text-orange-600 mb-1">
                                Access Token (Password)
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-transparent border-2 border-gray-800 p-4 focus:border-orange-600 outline-none transition-colors text-lg"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        {error && (
                            <div className="bg-red-900/50 border-l-4 border-red-600 p-4 text-xs">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="group relative w-full bg-white text-black font-black py-5 uppercase tracking-widest hover:bg-orange-600 hover:text-white transition-all overflow-hidden"
                        >
                            <span className="relative z-10">Initialize Session</span>
                            <div className="absolute top-0 left-0 w-full h-full bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        </button>
                    </form>

                    <div className="mt-24 flex items-center gap-4">
                        <div className="h-[2px] w-12 bg-gray-800" />
                        <span className="text-[10px] text-gray-600 uppercase">System Integrity Secured</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
