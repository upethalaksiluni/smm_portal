import { cn } from "../../utils/cn"

export default function Badge({ children, tone = "default" }) {
    const tones = {
        default: "bg-white/5 text-white border-white/10",
        blue: "bg-blue-500/10 text-blue-300 border-blue-400/20",
        green: "bg-emerald-500/10 text-emerald-300 border-emerald-400/20",
        yellow: "bg-amber-500/10 text-amber-300 border-amber-400/20",
        red: "bg-rose-500/10 text-rose-300 border-rose-400/20",
        purple: "bg-violet-500/10 text-violet-300 border-violet-400/20",
    }

    return (
        <span className={cn("inline-flex rounded-full border px-3 py-1 text-xs font-medium", tones[tone])}>
      {children}
    </span>
    )
}