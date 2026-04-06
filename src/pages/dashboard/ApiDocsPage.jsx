import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"

export default function ApiDocsPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="API" subtitle="Basic API usage demo" />
            <PageCard title="API Example">
        <pre className="overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--panel-3)] p-4 text-sm text-slate-300">
{`POST /api/orders
{
  "service": 6825,
  "link": "https://t.me/sample",
  "quantity": 1000
}`}
        </pre>
            </PageCard>
        </div>
    )
}