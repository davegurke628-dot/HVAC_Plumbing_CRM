import { useState, useEffect } from "react";
import {
    collection,
    onSnapshot,
    query,
    where,
    doc,
    updateDoc
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { Job } from "../types";

export function useTechnicianJobs(techId: string = "Tech_01") {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(
            collection(db, "jobs"),
            where("techId", "==", techId),
            where("status", "!=", "completed")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
            setJobs(data);
            setLoading(false);
        });
        return unsubscribe;
    }, [techId]);

    const updateJobStatus = async (jobId: string, status: Job["status"]) => {
        const jobRef = doc(db, "jobs", jobId);
        await updateDoc(jobRef, {
            status,
            ...(status === 'completed' ? { completedAt: Date.now() } : {})
        });
    };

    return { jobs, loading, updateJobStatus };
}
