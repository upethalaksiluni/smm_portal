import SectionTitle from "../../components/common/SectionTitle"
import StatCard from "../../components/common/StatCard"
import PageCard from "../../components/common/PageCard"
import { dashboardStats, paymentMethods, recentOrders } from "../../data/dashboard"
import StatusBadge from "../../components/common/StatusBadge"
import { formatMoney } from "../../utils/format"

export default function UserDashboardPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Dashboard" subtitle="Overview of orders, balance and spending" />

            <div className="grid gap-4 md:grid-cols-3">
                <StatCard label={dashboardStats[0].label} value={dashboardStats[0].value} tone="green" />
                <StatCard label={dashboardStats[1].label} value={dashboardStats[1].value} money tone="purple" />
                <StatCard label={dashboardStats[2].label} value={dashboardStats[2].value} money tone="blue" />
            </div>

            <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                <PageCard title="Recent Orders">
                    <div className="space-y-4">
                        {recentOrders.map((item) => (
                            <div key={item.id} className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <p className="font-medium">{item.service}</p>
                                        <p className="mt-1 text-xs text-[var(--muted)]">{item.id}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <p className="text-sm">${formatMoney(item.charge)}</p>
                                        <StatusBadge status={item.status} />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </PageCard>

                <PageCard title="Load management without trouble">
                    <div className="space-y-3">
                        {paymentMethods.map((item) => (
                            <div key={item} className="flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                                <span>{item}</span>
                                <span className="text-sm text-[var(--muted)]">+2</span>
                            </div>
                        ))}
                    </div>
                </PageCard>
            </div>
        </div>
    )
}