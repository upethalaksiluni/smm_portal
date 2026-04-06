import { useMemo, useState } from "react"
import { categories, services } from "../../data/services"
import Select from "../ui/Select"
import Input from "../ui/Input"
import Button from "../ui/Button"
import Badge from "../ui/Badge"

export default function OrderForm() {
    const [category, setCategory] = useState(categories[0])
    const filtered = useMemo(() => services.filter((s) => s.category === category), [category])
    const [serviceId, setServiceId] = useState(filtered[0]?.id || services[0].id)
    const [link, setLink] = useState("")
    const [quantity, setQuantity] = useState("")

    const active = services.find((s) => s.id === Number(serviceId)) || services[0]
    const charge = ((Number(quantity || 0) / 1000) * active.rate).toFixed(2)

    return (
        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="glass rounded-3xl p-5 md:p-6">
                <div className="mb-5 flex flex-wrap gap-3">
                    <Button className="rounded-full px-5">Place an Order</Button>
                    <Button variant="secondary" className="rounded-full px-5">Mass Order</Button>
                    <Button variant="ghost" className="rounded-full px-5">Search By ID</Button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm text-[var(--muted)]">Category</label>
                        <Select
                            value={category}
                            onChange={(e) => {
                                setCategory(e.target.value)
                                const next = services.find((s) => s.category === e.target.value)
                                if (next) setServiceId(next.id)
                            }}
                        >
                            {categories.map((item) => (
                                <option key={item}>{item}</option>
                            ))}
                        </Select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-[var(--muted)]">Service</label>
                        <Select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
                            {filtered.map((item) => (
                                <option key={item.id} value={item.id}>
                                    {item.name}
                                </option>
                            ))}
                        </Select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-[var(--muted)]">Link</label>
                        <Input value={link} onChange={(e) => setLink(e.target.value)} placeholder="Paste target link" />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-[var(--muted)]">Quantity</label>
                        <Input value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder={`Min: ${active.min} - Max: ${active.max}`} />
                    </div>

                    <div className="flex flex-col gap-3 border-t border-[var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between">
                        <Badge tone="blue">Charge ${charge}</Badge>
                        <Button>Place an Order</Button>
                    </div>
                </div>
            </div>

            <div className="glass rounded-3xl p-5 md:p-6">
                <h3 className="mb-5 text-lg font-semibold">Service Description</h3>
                <div className="space-y-4">
                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                        <p className="font-medium">{active.name}</p>
                        <p className="mt-2 text-sm text-[var(--muted)]">${active.rate}/1000</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Badge tone="yellow">{active.avgTime}</Badge>
                        <Badge tone="green">${active.rate}/1000</Badge>
                        <Badge tone="purple">Refill: {active.refill}</Badge>
                    </div>

                    <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4 text-sm text-[var(--muted)]">
                        {active.desc}
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                            <p className="text-xs text-[var(--muted)]">Speed</p>
                            <p className="mt-2 font-medium">Normal</p>
                        </div>
                        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                            <p className="text-xs text-[var(--muted)]">Start</p>
                            <p className="mt-2 font-medium">0 - 30 min</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}