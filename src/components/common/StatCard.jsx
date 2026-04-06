import Card from "../ui/Card"
import { formatMoney, formatNumber } from "../../utils/format"

export default function StatCard({ label, value, money = false, tone = "blue" }) {
    const rings = {
        blue: "from-blue-500/30 to-cyan-400/10",
        purple: "from-violet-500/30 to-fuchsia-400/10",
        green: "from-emerald-500/30 to-lime-400/10",
    }

    return (
        <Card className="soft-grid rounded-3xl p-5">
            <div className={`mb-4 h-10 w-10 rounded-full bg-gradient-to-br ${rings[tone]} ring-1 ring-white/10`} />
            <p className="text-sm text-[var(--muted)]">{label}</p>
            <p className="mt-2 text-2xl font-semibold">{money ? `$${formatMoney(value)}` : formatNumber(value)}</p>
        </Card>
    )
}