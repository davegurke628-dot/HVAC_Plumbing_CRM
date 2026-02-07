"use client";

import { useState } from "react";
import { useCustomers } from "@/hooks/useFirestore";

export default function CustomerForm({ onClose }: { onClose: () => void }) {
    const { addCustomer } = useCustomers();
    const [formData, setFormData] = useState({
        name: "",
        address: "",
        phone: "",
        email: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await addCustomer(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 font-mono">
            <div className="bg-black border-4 border-white p-8 max-w-md w-full relative">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-white"
                >
                    [ CLOSE ]
                </button>

                <h2 className="text-2xl font-black mb-8 border-b-4 border-orange-600 inline-block uppercase">Register.New.Client</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[10px] uppercase font-bold text-orange-600 mb-1">Legal Name / Entity</label>
                        <input
                            className="w-full bg-transparent border-2 border-gray-800 p-3 text-sm focus:border-white outline-none"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-[10px] uppercase font-bold text-orange-600 mb-1">Primary HQ Address</label>
                        <input
                            className="w-full bg-transparent border-2 border-gray-800 p-3 text-sm focus:border-white outline-none"
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[10px] uppercase font-bold text-orange-600 mb-1">Comms.Phone</label>
                            <input
                                className="w-full bg-transparent border-2 border-gray-800 p-3 text-sm focus:border-white outline-none"
                                value={formData.phone}
                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] uppercase font-bold text-orange-600 mb-1">Comms.Email</label>
                            <input
                                className="w-full bg-transparent border-2 border-gray-800 p-3 text-sm focus:border-white outline-none"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-orange-600 text-white font-black py-4 uppercase tracking-widest mt-4 hover:bg-white hover:text-black transition-colors"
                    >
                        Append to Database
                    </button>
                </form>
            </div>
        </div>
    );
}
