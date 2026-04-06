import SectionTitle from "../../components/common/SectionTitle"
import OrderForm from "../../components/forms/OrderForm"

export default function NewOrderPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="New Order" subtitle="Select a service and place your order" />
            <OrderForm />
        </div>
    )
}