import Card from "../ui/Card"

export default function PageCard({ title, right, children, className = "" }) {
    return (
        <Card className={`p-5 md:p-6 ${className}`}>
            <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold">{title}</h3>
                {right}
            </div>
            {children}
        </Card>
    )
}