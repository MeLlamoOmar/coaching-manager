import {describe, expect, test} from 'vitest'
import type Associate from '../models/associate'
import type Supervisor from '../models/supervisor';
import { getAssociateByEmail, filterAssociatesBySupervisor, getAssociateWithPendingCoachings } from '../services/associate.service';

const michael: Supervisor = {
    name: "Michael Brown",
    email: "michael@example.com",
};

const otherMichael: Supervisor = {
    name: "Michael Brown",
    email: "otherMichael@example.com",
};

const david: Supervisor = {
    name: "David Wilson",
    email: "david@example.com",
};

const extremeMichael: Supervisor = {
    name: "Michael Brown",
    email: "MICHAEL@EXAMPLE.com   ",
};

const associates: Associate[] = [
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

describe("filterAssociatesBySupervisor", () => {
    test("Test that we can filter by supervisor email", () => {

        const length = filterAssociatesBySupervisor(associates, michael).length
        
        expect(length).toBe(2)
    })

    test("Not normalized email", () => {
        const length = filterAssociatesBySupervisor(associates, extremeMichael).length

        expect(length).toBe(2)
    })

    test("Test that the associate come in the same order", () => {
        const expected = [{
                name: "John Smith",
                email: "john@example.com",
                supervisor: michael,
                coaching1Sent: true,
                coaching2Sent: false,
                individualFeedback: undefined,
            },{
                name: "Jessica Taylor",
                email: "jessica@example.com",
                supervisor: michael,
                coaching1Sent: false,
                coaching2Sent: true,
                individualFeedback: undefined,
            }]
        expect(filterAssociatesBySupervisor(associates, michael)).toStrictEqual(expected)
    })

    test("Return an empty array if no supervisor found", () => {
        expect(filterAssociatesBySupervisor(associates, david)).toStrictEqual([])
    })

    test("Return an empty array if no assiocetes are passed", () => {
        expect(filterAssociatesBySupervisor([], michael)).toStrictEqual([])
    })
})

describe("getAssociateByEmail", () => {
    test("Find associate by email", () => {

        const expected = {
            name: "John Smith",
            email: "john@example.com",
            supervisor: michael,
            coaching1Sent: true,
            coaching2Sent: false,
            individualFeedback: undefined,
        }

        expect(getAssociateByEmail(associates, "john@example.com")).toMatchObject(expected)
    })

    test("Find associate by not normilized email", () => {

        const expected = {
            name: "John Smith",
            email: "john@example.com",
            supervisor: michael,
            coaching1Sent: true,
            coaching2Sent: false,
            individualFeedback: undefined,
        }

        expect(getAssociateByEmail(associates, "  JOHN@EXAMPLE.COM  ")).toMatchObject(expected)
    })

    test("Return undefined if no match by email", () => {
        expect(getAssociateByEmail(associates, "noExist@example.com")).toBe(undefined)
    })

    test("Return undefined if no associates are passed", () => {
        expect(getAssociateByEmail([], "noExist@example.com")).toBe(undefined)
    })
})

describe("getAssociateWithPendingCoachings", () => {
    test("Tests that we can filter associates with pending coachings", () => {
        const expected = [{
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
            },{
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
            },]

        expect(getAssociateWithPendingCoachings(associates)).toMatchObject(expected)
    })

    test("Return empty array if no pending coachings", () => {
        const testArray = [{
            name: "Jessica Taylor",
            email: "jessica@example.com",
            supervisor: michael,
            coaching1Sent: true,
            coaching2Sent: true,
            individualFeedback: undefined,
        },
        {
            name: "Daniel Anderson",
            email: "daniel@example.com",
            supervisor: otherMichael,
            coaching1Sent: true,
            coaching2Sent: true,
            individualFeedback: undefined,
        }]

        expect(getAssociateWithPendingCoachings(testArray)).toStrictEqual([])
    })

    test("Return a empty array if no associates are passed", () => {
        expect(getAssociateWithPendingCoachings([])).toStrictEqual([])
    })
})