"use client";

import { useJobs } from "@/hooks/useFirestore";

export default function JobList() {
    const { jobs, loading } = useJobs();

    if (loading) return <div className="text-[10px] animate-pulse">READING_JOBS...</div>;

    return (
        <div className="space-y-4">
            {jobs.length === 0 ? (
                <div className="border-2 border-dashed border-gray-800 p-8 text-center text-[10px] text-gray-500 italic">
                    No active protocol instances detected.
                </div>
            ) : (
                jobs.map(job => (
                    <div key={job.id} className="bg-gray-900 border-l-4 border-orange-600 p-4 flex justify-between items-center group">
                        <div>
                            <div className="text-xs font-black uppercase tracking-widest">{job.jobType}</div>
                            <div className="text-[10px] text-gray-500 mt-1">{job.customerId}</div>
                        </div>
                        <div className="text-right">
                            <div className={`text-[10px] font-bold px-2 py-1 uppercase ${job.status === 'completed' ? 'bg-green-600 text-white' :
                                    job.status === 'in_progress' ? 'bg-orange-600 text-white' :
                                        'bg-gray-800 text-gray-400'
                                }`}>
                                {job.status}
                            </div>
                            <div className="text-[10px] text-gray-600 mt-1">{new Date(job.scheduledDate).toLocaleDateString()}</div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
