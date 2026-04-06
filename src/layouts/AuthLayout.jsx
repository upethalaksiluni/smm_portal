export default function AuthLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-10">
            <div className="grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-[var(--line)] bg-[var(--panel)] shadow-[0_30px_100px_rgba(0,0,0,0.45)] lg:grid-cols-[1.05fr_0.95fr]">
                <div className="hidden bg-[radial-gradient(circle_at_top_left,rgba(29,140,255,0.16),transparent_35%),radial-gradient(circle_at_center,rgba(109,73,255,0.12),transparent_32%),linear-gradient(180deg,#081024,#050816)] p-10 lg:block">
                    <div className="flex h-full flex-col justify-between">
                        <div>
                            <div className="mb-6 flex items-center gap-3">
                                <div className="h-12 w-12 rounded-2xl gradient-primary" />
                                <div>
                                    <p className="text-2xl font-bold">SMMSource</p>
                                    <p className="text-sm text-[var(--muted)]">Dark neon admin demo</p>
                                </div>
                            </div>
                            <h2 className="max-w-md text-4xl font-semibold leading-tight">
                                Manage orders, funds and client growth in one clean panel.
                            </h2>
                        </div>
                        <div className="rounded-3xl border border-[var(--line)] bg-white/5 p-6">
                            <p className="text-sm text-[var(--muted)]">
                                Demo mode available for user and admin login.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-6 sm:p-10">
                    {children}
                </div>
            </div>
        </div>
    )
}