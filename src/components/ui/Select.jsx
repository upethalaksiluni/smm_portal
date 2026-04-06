import { cn } from "../../utils/cn"

export default function Select({ className, children, ...props }) {
    return (
        <select
            className={cn(
                "w-full rounded-xl border border-[var(--line)] bg-[var(--panel-3)] px-4 py-3 text-sm text-white outline-none transition focus:border-[var(--primary)]",
                className
            )}
            {...props}
        >
            {children}
        </select>
    )
}