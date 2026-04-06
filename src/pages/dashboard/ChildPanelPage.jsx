import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"

export default function ChildPanelPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Child Panel" subtitle="Sub-panel management area" />
            <PageCard title="Child Panel Setup">
                <div className="rounded-2xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--muted)]">
                    Child panel settings placeholder
                </div>
            </PageCard>
        </div>
    )
}