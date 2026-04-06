import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"

export default function MassOrderPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Mass Order" subtitle="Bulk order tool demo" />
            <PageCard title="Bulk Order Input">
        <textarea
            className="min-h-[220px] w-full rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4 text-sm text-white outline-none"
            placeholder="service_id | link | quantity"
        />
            </PageCard>
        </div>
    )
}