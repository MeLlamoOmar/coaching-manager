import type Associate from "../models/associate";
import { type CoachingType } from "../models/coaching";

export const getPendingCoachings = (associate: Associate) => {
    let pendingCoachings: CoachingType[] = []

    if (!associate.coaching1Sent) {
        pendingCoachings.push(1)
    }

    if (!associate.coaching2Sent) {
        pendingCoachings.push(2)
    }

    return pendingCoachings
}

export const getWeeklyProgress = (associates: Associate[]) => {
    const numberOfCoachings = 2

    const total = associates.length * numberOfCoachings
    let coaching1 = 0
    let coaching2 = 0

    associates.forEach(associate => {
        if (associate.coaching1Sent) {
            coaching1 += 1
        }

        if (associate.coaching2Sent) {
            coaching2 += 1
        }
    })

    return {total, coaching1, coaching2}
}