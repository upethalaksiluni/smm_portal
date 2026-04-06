import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"
import OrdersTable from "../../components/tables/OrdersTable"

export default function OrdersPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Orders" subtitle="Track all submitted orders" />
            <PageCard title="Order History">
                <OrdersTable />
            </PageCard>
        </div>
    )
}