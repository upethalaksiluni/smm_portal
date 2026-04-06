import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"

export default function AffiliatesPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Affiliates" subtitle="Referral and affiliate tools" />
            <PageCard title="Affiliate Program">
                <div className="rounded-2xl border border-dashed border-[var(--line)] p-8 text-center text-[var(--muted)]">
                    Affiliate module placeholder for future upgrade
                </div>
            </PageCard>
        </div>
    )
}