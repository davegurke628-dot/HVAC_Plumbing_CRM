"use client";

import { Customer } from "@/types";
import { useCustomers, useJobs } from "@/hooks/useFirestore";

export default function CustomerList() {
    const { customers, loading } = useCustomers();
    const { dispatchJob } = useJobs();

    if (loading) return <div className="text-[10px] animate-pulse">READING_DATABASE...</div>;

    const handleDispatch = (customer: Customer) => {
        dispatchJob({
            customerId: customer.name, // Using name for simplicity in MVP display
            techId: "Tech_01",
            status: "pending",
            jobType: "maintenance",
            scheduledDate: new Date().toISOString(),
        });
    };

    return (
        <div className="space-y-2">
            {customers.map(customer => (
                <div key={customer.id} className="border border-gray-800 p-3 hover:border-orange-600 transition-colors group relative">
                    <div className="flex justify-between items-start pr-12">
                        <div>
                            <h4 className="text-xs font-black uppercase text-white group-hover:text-orange-600">{customer.name}</h4>
                            <p className="text-[10px] text-gray-400 mt-1 truncate">{customer.address}</p>
                        </div>
                        <div className="text-[9px] text-gray-500 uppercase tracking-widest">IDC: {customer.id.slice(0, 3)}</div>
                    </div>
                    <button
                        onClick={() => handleDispatch(customer)}
                        className="absolute right-2 bottom-2 bg-orange-600 text-white text-[8px] font-black px-2 py-1 uppercase opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        Dispatch
                    </button>
                </div>
            ))}
        </div>
    );
}
