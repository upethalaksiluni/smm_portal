import { users } from "../../data/users"
import StatusBadge from "../common/StatusBadge"
import { formatMoney, shortDate } from "../../utils/format"

export default function UsersTable() {
    return (
        <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
            <div className="hidden grid-cols-5 gap-4 bg-white/5 px-4 py-3 text-xs uppercase tracking-wide text-[var(--muted)] md:grid">
                <div>User</div>
                <div>Email</div>
                <div>Balance</div>
                <div>Status</div>
                <div>Joined</div>
            </div>

            <div className="divide-y divide-[var(--line)]">
                {users.map((item) => (
                    <div key={item.id} className="grid gap-3 px-4 py-4 md:grid-cols-5 md:items-center">
                        <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-xs text-[var(--muted)]">{item.id}</p>
                        </div>
                        <div>{item.email}</div>
                        <div>${formatMoney(item.balance)}</div>
                        <div><StatusBadge status={item.status} /></div>
                        <div>{shortDate(item.joined)}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}