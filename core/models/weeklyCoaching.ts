import type Associate from "./associate"
import type CoachingContent from "./coaching"

export default interface WeeklyCoaching {
    week: string
    coaching1: CoachingContent
    coaching2: CoachingContent
    associates: Associate[]
}