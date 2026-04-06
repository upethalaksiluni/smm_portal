import { cn } from "../../utils/cn"

export default function Button({
                                   children,
                                   className,
                                   variant = "primary",
                                   type = "button",
                                   ...props
                               }) {
    const variants = {
        primary: "gradient-primary text-white shadow-[0_10px_30px_rgba(29,140,255,0.25)]",
        secondary: "bg-panel-2 text-white border border-[var(--line)]",
        ghost: "bg-transparent text-white border border-[var(--line)]",
    }

    return (
        <button
            type={type}
            className={cn(
                "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:opacity-90",
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    )
}