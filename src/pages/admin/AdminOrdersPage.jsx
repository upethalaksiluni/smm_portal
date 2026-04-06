import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"
import OrdersTable from "../../components/tables/OrdersTable"

export default function AdminOrdersPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Admin Orders" subtitle="Review and monitor all order activity" />
            <PageCard title="All Orders">
                <OrdersTable />
            </PageCard>
        </div>
    )
}