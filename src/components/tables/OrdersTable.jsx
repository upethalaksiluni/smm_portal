import { orders } from "../../data/orders"
import StatusBadge from "../common/StatusBadge"
import { formatMoney, shortDate } from "../../utils/format"

export default function OrdersTable() {
    return (
        <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
            <div className="hidden grid-cols-6 gap-4 bg-white/5 px-4 py-3 text-xs uppercase tracking-wide text-[var(--muted)] md:grid">
                <div>ID</div>
                <div>Service</div>
                <div>Quantity</div>
                <div>Charge</div>
                <div>Status</div>
                <div>Date</div>
            </div>

            <div className="divide-y divide-[var(--line)]">
                {orders.map((item) => (
                    <div key={item.id} className="grid gap-3 px-4 py-4 md:grid-cols-6 md:items-center">
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">ID</p>
                            <p className="font-medium">{item.id}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Service</p>
                            <p>{item.service}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Quantity</p>
                            <p>{item.quantity}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Charge</p>
                            <p>${formatMoney(item.charge)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Status</p>
                            <StatusBadge status={item.status} />
                        </div>
                        <div>
                            <p className="text-xs text-[var(--muted)] md:hidden">Date</p>
                            <p>{shortDate(item.date)}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}