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
    let submittedCoaching1 = 0
    let submittedCoaching2 = 0

    associates.forEach(associate => {
        if (associate.coaching1Sent) {
            submittedCoaching1 += 1
        }

        if (associate.coaching2Sent) {
            submittedCoaching2 += 1
        }
    })

    return {total, submittedCoaching1, submittedCoaching2}
}

export const getPendingAssociatesByCoaching = (associates: Associate[], coachingType: CoachingType) => {
    return associates.filter(associate => getPendingCoachings(associate).includes(coachingType))
}