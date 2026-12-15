export type CoachingType = 1 | 2

export default interface CoachingContent {
    type: CoachingType
    date: string
    feedback: string
}