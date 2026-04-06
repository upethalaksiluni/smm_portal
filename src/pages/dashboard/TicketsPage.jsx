import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"

export default function TicketsPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Tickets" subtitle="Support requests will appear here" />
            <PageCard title="Support Center">
                <div className="rounded-2xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--muted)]">
                    Ticket module placeholder for MVP demo
                </div>
            </PageCard>
        </div>
    )
}