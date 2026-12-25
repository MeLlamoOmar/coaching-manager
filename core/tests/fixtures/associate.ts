import type Associate from "@/core/models/associate";
import type Supervisor from "@/core/models/supervisor";

export const michael: Supervisor = {
    name: "Michael Brown",
    email: "michael@example.com",
};

export const otherMichael: Supervisor = {
    name: "Michael Brown",
    email: "otherMichael@example.com",
};

export const david: Supervisor = {
    name: "David Wilson",
    email: "david@example.com",
};

export const extremeMichael: Supervisor = {
    name: "Michael Brown",
    email: "MICHAEL@EXAMPLE.com   ",
};

export const associates: Associate[] = [
        {
            name: "John Smith",
            email: "john@example.com",
            supervisor: michael,
            coaching1Sent: true,
            coaching2Sent: false,
            individualFeedback: undefined,
        },
        {
            name: "Emily Davis",
            email: "emily@example.com",
            supervisor: otherMichael,
            coaching1Sent: false,
            coaching2Sent: false,
            individualFeedback: undefined,
        },
        {
            name: "James Miller",
            email: "james@example.com",
            supervisor: otherMichael,
            coaching1Sent: true,
            coaching2Sent: true,
            individualFeedback: undefined,
        },
        {
            name: "Jessica Taylor",
            email: "jessica@example.com",
            supervisor: michael,
            coaching1Sent: false,
            coaching2Sent: true,
            individualFeedback: undefined,
        },
        {
            name: "Daniel Anderson",
            email: "daniel@example.com",
            supervisor: otherMichael,
            coaching1Sent: false,
            coaching2Sent: false,
            individualFeedback: undefined,
        },
        {
            name: "Olivia Thomas",
            email: "olivia@example.com",
            supervisor: otherMichael,
            coaching1Sent: true,
            coaching2Sent: true,
            individualFeedback: undefined,
        },
    ];