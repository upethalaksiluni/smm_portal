import { NavLink } from "react-router-dom"
import { adminMenu, userMenu } from "../../constants/navigation"
import { useAuth } from "../../hooks/useAuth"
import { useSidebar } from "../../hooks/useSidebar"
import { cn } from "../../utils/cn"

export default function Sidebar() {
    const { user } = useAuth()
    const { sidebarOpen, closeSidebar } = useSidebar()
    const menu = user?.role === "admin" ? adminMenu : userMenu

    return (
        <>
            <div
                className={cn(
                    "fixed inset-0 z-30 bg-black/60 md:hidden",
                    sidebarOpen ? "block" : "hidden"
                )}
                onClick={closeSidebar}
            />
            <aside
                className={cn(
                    "glass fixed left-0 top-0 z-40 flex h-screen w-[280px] flex-col rounded-none border-r border-[var(--line)] p-5 transition-transform md:translate-x-0",
                    sidebarOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="mb-6 flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl gradient-primary" />
                    <div>
                        <p className="text-xl font-bold">SMMSource</p>
                        <p className="text-xs text-[var(--muted)]">Growth dashboard</p>
                    </div>
                </div>

                <div className="mb-6 rounded-2xl border border-[var(--line)] bg-[var(--panel-2)] p-3">
                    <p className="text-xs text-[var(--muted)]">My Account</p>
                    <p className="mt-1 font-semibold">{user?.name || "Guest User"}</p>
                    <p className="text-xs text-[var(--muted)]">{user?.email || "demo@example.com"}</p>
                </div>

                <nav className="flex-1 space-y-2 overflow-y-auto">
                    {menu.map((item) => {
                        const Icon = item.icon
                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={closeSidebar}
                                className={({ isActive }) =>
                                    cn(
                                        "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                                        isActive
                                            ? "gradient-primary text-white"
                                            : "border border-transparent bg-transparent text-slate-300 hover:border-[var(--line)] hover:bg-[var(--panel-2)]"
                                    )
                                }
                            >
                                <Icon className="h-4 w-4" />
                                <span>{item.label}</span>
                            </NavLink>
                        )
                    })}
                </nav>
            </aside>
        </>
    )
}