import type Associate from "../models/associate";
import type Supervisor from "../models/supervisor";

export const filterAssociatesBySupervisor = (associates: Associate[], supervisor: Supervisor) => {
    const normalizedEmail = supervisor.email.trim().toLowerCase()
    return associates.filter(associate => associate.supervisor.email.trim().toLowerCase() === normalizedEmail)
}

export const getAssociateByEmail = (associates: Associate[], email: string) => {
    const normalizedEmail = email.trim().toLowerCase()
    return associates.find(a => a.email.trim().toLowerCase() === normalizedEmail)
}

export const getAssociateWithPendingCoachings = (associates: Associate[]) => {
    return associates.filter(associate => !associate.coaching1Sent || !associate.coaching2Sent)
}