export type Customer = {
    id: string;
    name: string;
    address: string;
    phone: string;
    email: string;
    createdAt: number;
};

export type Equipment = {
    id: string;
    customerId: string;
    type: string;
    modelNum: string;
    serialNum: string;
    installDate?: string;
    lastServiceDate?: string;
};

export type MaintenanceContract = {
    id: string;
    customerId: string;
    contractType: "Annual" | "Bi-Annual" | "VIP";
    startDate: string;
    nextDueDate: string;
    status: "active" | "paused" | "expired";
};

export type Job = {
    id: string;
    customerId: string;
    techId: string;
    status: "pending" | "en_route" | "in_progress" | "completed";
    jobType: "maintenance" | "repair" | "emergency";
    notes?: string;
    scheduledDate: string;
    completedAt?: number;
};
