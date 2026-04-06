export default function SectionTitle({ title, subtitle }) {
    return (
        <div className="mb-6">
            <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
            {subtitle ? <p className="mt-1 text-sm text-[var(--muted)]">{subtitle}</p> : null}
        </div>
    )
}