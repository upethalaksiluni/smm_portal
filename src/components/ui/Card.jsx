import { cn } from "../../utils/cn"

export default function Card({ className, children }) {
    return <div className={cn("glass rounded-3xl", className)}>{children}</div>
}