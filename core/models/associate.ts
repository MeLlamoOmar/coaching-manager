import type Supervisor from "./supervisor"

export default interface Associate {
    name: string
    email: string
    supervisor: Supervisor
    coaching1Sent: boolean
    coaching2Sent: boolean
    individualFeedback: string | undefined
}