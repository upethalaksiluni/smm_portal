import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"

export default function UpdatesPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Updates" subtitle="Latest announcements and service notices" />
            <PageCard title="Announcements">
                <div className="space-y-4">
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                        System maintenance scheduled for Sunday night.
                    </div>
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                        New TikTok services will be added in the next phase.
                    </div>
                </div>
            </PageCard>
        </div>
    )
}