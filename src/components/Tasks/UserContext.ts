import { createContext } from "react"

export type User = {
    name: string
    theme: "light" | "dark"
}

export const UserContext = createContext<User | null>(null)