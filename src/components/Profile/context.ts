import { createContext } from "react";


export type User = {
id: number
theme: 'light' | 'dark'
}


export const UserContext = createContext<User | null>(null)