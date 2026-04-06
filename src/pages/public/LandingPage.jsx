import { Link } from "react-router-dom"
import Button from "../../components/ui/Button"
import { ROUTES } from "../../constants/routes"

export default function LandingPage() {
    return (
        <div className="min-h-screen px-4 py-10 md:px-8">
            <div className="mx-auto max-w-7xl">
                <header className="mb-10 flex items-center justify-between rounded-3xl border border-[var(--line)] bg-[var(--panel)] px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-2xl gradient-primary" />
                        <div>
                            <p className="text-xl font-bold">SMMSource</p>
                            <p className="text-xs text-[var(--muted)]">Demo panel</p>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Link to={ROUTES.LOGIN}><Button variant="secondary">Login</Button></Link>
                        <Link to={ROUTES.REGISTER}><Button>Get Started</Button></Link>
                    </div>
                </header>

                <section className="grid gap-6 rounded-[36px] border border-[var(--line)] bg-[var(--panel)] p-8 lg:grid-cols-2 lg:p-12">
                    <div className="flex flex-col justify-center">
                        <p className="mb-3 text-sm text-[var(--primary)]">Frontend Demo</p>
                        <h1 className="max-w-xl text-4xl font-semibold leading-tight md:text-6xl">
                            Smart SMM management with a premium dashboard experience.
                        </h1>
                        <p className="mt-5 max-w-xl text-base text-[var(--muted)] md:text-lg">
                            User dashboard, add funds, place orders, service listing and admin monitoring with a dark neon style.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Link to={ROUTES.LOGIN}><Button className="px-6 py-3">Open Demo</Button></Link>
                            <a href="https://wa.me/94700000000" target="_blank"><Button variant="secondary" className="px-6 py-3">WhatsApp</Button></a>
                        </div>
                    </div>

                    <div className="soft-grid glass rounded-[32px] p-6">
                        <div className="grid gap-4 md:grid-cols-2">
                            <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel-2)] p-5">
                                <p className="text-sm text-[var(--muted)]">Orders</p>
                                <p className="mt-3 text-3xl font-semibold">1.65M+</p>
                            </div>
                            <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel-2)] p-5">
                                <p className="text-sm text-[var(--muted)]">Payment</p>
                                <p className="mt-3 text-3xl font-semibold">Gateway Ready</p>
                            </div>
                            <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel-2)] p-5">
                                <p className="text-sm text-[var(--muted)]">Support</p>
                                <p className="mt-3 text-3xl font-semibold">WhatsApp</p>
                            </div>
                            <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel-2)] p-5">
                                <p className="text-sm text-[var(--muted)]">Responsive</p>
                                <p className="mt-3 text-3xl font-semibold">Mobile First</p>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}