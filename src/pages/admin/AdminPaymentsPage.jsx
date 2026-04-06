import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"
import TransactionsTable from "../../components/tables/TransactionsTable"

export default function AdminPaymentsPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Admin Payments" subtitle="Track user top-ups and payment status" />
            <PageCard title="Payments">
                <TransactionsTable />
            </PageCard>
        </div>
    )
}