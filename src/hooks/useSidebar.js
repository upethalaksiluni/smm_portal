import { useContext } from "react"
import { UIContext } from "../context/UIContext"

export function useSidebar() {
    return useContext(UIContext)
}