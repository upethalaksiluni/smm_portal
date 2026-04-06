import SectionTitle from "../../components/common/SectionTitle"
import StatCard from "../../components/common/StatCard"
import PageCard from "../../components/common/PageCard"

export default function AdminDashboardPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Admin Dashboard" subtitle="System monitoring and business overview" />

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Users" value={1240} tone="blue" />
                <StatCard label="Orders" value={82155} tone="purple" />
                <StatCard label="Revenue" value={9850.25} money tone="green" />
                <StatCard label="Pending Payments" value={14} tone="blue" />
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
                <PageCard title="System Health">
                    <div className="space-y-3">
                        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">API Provider: Connected</div>
                        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">Payment Gateway: Ready</div>
                        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">WhatsApp Button: Active</div>
                    </div>
                </PageCard>

                <PageCard title="Notes">
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4 text-[var(--muted)]">
                        This is the admin demo page for preview before backend integration.
                    </div>
                </PageCard>
            </div>
        </div>
    )
}