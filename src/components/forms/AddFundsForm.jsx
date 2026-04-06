import { useState } from "react"
import Input from "../ui/Input"
import Select from "../ui/Select"
import Button from "../ui/Button"
import { paymentMethods } from "../../data/dashboard"

export default function AddFundsForm() {
    const [amount, setAmount] = useState("25")
    const [method, setMethod] = useState(paymentMethods[0])

    return (
        <form className="space-y-4">
            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Amount</label>
                <Input value={amount} onChange={(e) => setAmount(e.target.value)} />
            </div>

            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Payment Method</label>
                <Select value={method} onChange={(e) => setMethod(e.target.value)}>
                    {paymentMethods.map((item) => (
                        <option key={item}>{item}</option>
                    ))}
                </Select>
            </div>

            <Button className="w-full">Proceed to Payment</Button>
        </form>
    )
}