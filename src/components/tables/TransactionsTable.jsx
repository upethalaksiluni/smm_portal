import { transactions } from "../../data/transactions"
import StatusBadge from "../common/StatusBadge"
import { formatMoney, shortDate } from "../../utils/format"

export default function TransactionsTable() {
    return (
        <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
            <div className="hidden grid-cols-4 gap-4 bg-white/5 px-4 py-3 text-xs uppercase tracking-wide text-[var(--muted)] md:grid">
                <div>ID</div>
                <div>Method</div>
                <div>Amount</div>
                <div>Status</div>
            </div>

            <div className="divide-y divide-[var(--line)]">
                {transactions.map((item) => (
                    <div key={item.id} className="grid gap-3 px-4 py-4 md:grid-cols-4 md:items-center">
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">ID</p>
                            <p className="font-medium">{item.id}</p>
                            <p className="text-xs text-[var(--muted)]">{shortDate(item.date)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Method</p>
                            <p>{item.method}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Amount</p>
                            <p>${formatMoney(item.amount)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Status</p>
                            <StatusBadge status={item.status} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}