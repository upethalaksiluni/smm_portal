import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"
import AddFundsForm from "../../components/forms/AddFundsForm"
import TransactionsTable from "../../components/tables/TransactionsTable"

export default function AddFundsPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Add Funds" subtitle="Top up your wallet and review payment records" />

            <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
                <PageCard title="Wallet Top Up">
                    <AddFundsForm />
                </PageCard>

                <PageCard title="Transaction History">
                    <TransactionsTable />
                </PageCard>
            </div>
        </div>
    )
}