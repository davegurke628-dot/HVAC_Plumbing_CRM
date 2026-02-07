import { useState, useEffect } from "react";
import {
    collection,
    onSnapshot,
    query,
    orderBy,
    where,
    addDoc,
    doc,
    updateDoc
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Customer, Job, MaintenanceContract } from "@/types";

export function useCustomers() {
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, "customers"), orderBy("name"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer));
            setCustomers(data);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const addCustomer = async (customer: Omit<Customer, "id" | "createdAt">) => {
        await addDoc(collection(db, "customers"), {
            ...customer,
            createdAt: Date.now()
        });
    };

    return { customers, loading, addCustomer };
}

export function useJobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, "jobs"), orderBy("scheduledDate", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Job));
            setJobs(data);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    const updateJobStatus = async (jobId: string, status: Job["status"]) => {
        const jobRef = doc(db, "jobs", jobId);
        await updateDoc(jobRef, { status });
    };

    const dispatchJob = async (job: Omit<Job, "id">) => {
        await addDoc(collection(db, "jobs"), job);
    };

    return { jobs, loading, updateJobStatus, dispatchJob };
}

export function useMaintenanceContracts() {
    const [contracts, setContracts] = useState<MaintenanceContract[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const q = query(collection(db, "maintenance_contracts"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MaintenanceContract));
            setContracts(data);
            setLoading(false);
        });
        return unsubscribe;
    }, []);

    return { contracts, loading };
}
