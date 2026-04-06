import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"
import { services } from "../../data/services"
import Badge from "../../components/ui/Badge"

export default function ServicesPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Services" subtitle="Available services from the connected provider" />
            <PageCard title="Service List">
                <div className="space-y-4">
                    {services.map((item) => (
                        <div key={item.id} className="rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4">
                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                <div>
                                    <p className="font-medium">{item.name}</p>
                                    <p className="mt-1 text-sm text-[var(--muted)]">{item.desc}</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    <Badge tone="blue">${item.rate}/1000</Badge>
                                    <Badge tone="purple">{item.refill}</Badge>
                                    <Badge tone="yellow">{item.avgTime}</Badge>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </PageCard>
        </div>
    )
}