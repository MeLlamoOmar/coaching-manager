import { describe, expect, test, } from "vitest";
import { getPendingAssociatesByCoaching, getPendingCoachings, getWeeklyProgress } from "../services/coaching.service";
import { associates, michael, otherMichael } from "./fixtures/associate";

describe("getPendingCoachings", () => {
    test.each([
        [associates[0]!, [2]],
        [associates[1]!, [1, 2]],
        [associates[2]!, []],
        [associates[3]!, [1]]])("Testing if we return the pending coachings per associate", (associate, expected) => {
            expect(getPendingCoachings(associate)).toEqual(expected)
    })
})

describe("getWeeklyProgress", () => {
    test("Counts expected coachings and submissions by type", () => {
        const { total, submittedCoaching1, submittedCoaching2 } = getWeeklyProgress(associates)

        expect(total).toBe(12)
        expect(submittedCoaching1).toBe(3)
        expect(submittedCoaching2).toBe(3)
    })

    test("Returns zero for all counts when the associate list is empty", () => {
        const { total, submittedCoaching1, submittedCoaching2 } = getWeeklyProgress([])

        expect(total).toBe(0)
        expect(submittedCoaching1).toBe(0)
        expect(submittedCoaching2).toBe(0)
    })

    test("Unequal result for weekly progress", () => {
        const { total, submittedCoaching1, submittedCoaching2 } = getWeeklyProgress([associates[0]!])

        expect(total).toBe(2)
        expect(submittedCoaching1).toBe(1)
        expect(submittedCoaching2).toBe(0)
    })
})

describe("getAssociatesByCoaching", () => {
    test("Return all associates with coaching 1 pending", () => {
        const expected = [
            {
                name: "Emily Davis",
                email: "emily@example.com",
                supervisor: otherMichael,
                coaching1Sent: false,
                coaching2Sent: false,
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
        ]
        
        expect(getPendingAssociatesByCoaching(associates, 1)).toEqual(expected)
    })

    test("Return all associates with coaching 2 pending", () => {
        const expected = [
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
                name: "Daniel Anderson",
                email: "daniel@example.com",
                supervisor: otherMichael,
                coaching1Sent: false,
                coaching2Sent: false,
                individualFeedback: undefined,
            },
        ]

        expect(getPendingAssociatesByCoaching(associates, 2)).toEqual(expected)
    })

    test("Return empty list if no pending coachings to be sent", () => {
        const testArray = [
            {
                name: "James Miller",
                email: "james@example.com",
                supervisor: otherMichael,
                coaching1Sent: true,
                coaching2Sent: true,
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
        ]

        expect(getPendingAssociatesByCoaching(testArray, 1)).toEqual([])
        expect(getPendingAssociatesByCoaching(testArray, 2)).toEqual([])
    })

    test("Return empty list if empty associates list is passed", () => {
        expect(getPendingAssociatesByCoaching([], 1)).toEqual([])
        expect(getPendingAssociatesByCoaching([], 2)).toEqual([])
    })

    test("Preserves the order and contents of the input array", () => {
        const originalAssociatesArray = structuredClone(associates)

        getPendingAssociatesByCoaching(originalAssociatesArray, 1)

        expect(originalAssociatesArray).toEqual(associates)
    })
    
})