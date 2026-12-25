import { describe, expect, test, } from "vitest";
import { getPendingCoachings, getWeeklyProgress } from "../services/coaching.service";
import { associates } from "./fixtures/associate";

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
        const { total, coaching1, coaching2 } = getWeeklyProgress(associates)

        expect(total).toBe(12)
        expect(coaching1).toBe(3)
        expect(coaching2).toBe(3)
    })

    test("Returns zero for all counts when the associate list is empty", () => {
        const { total, coaching1, coaching2 } = getWeeklyProgress([])

        expect(total).toBe(0)
        expect(coaching1).toBe(0)
        expect(coaching2).toBe(0)
    })

    test("Unequal result for weekly progress", () => {
        const { total, coaching1, coaching2 } = getWeeklyProgress([associates[0]!])

        expect(total).toBe(2)
        expect(coaching1).toBe(1)
        expect(coaching2).toBe(0)
    })
})