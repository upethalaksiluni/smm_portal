import { Menu, Search, Wallet, ChevronDown } from "lucide-react"
import { useSidebar } from "../../hooks/useSidebar"
import { useAuth } from "../../hooks/useAuth"
import { formatMoney } from "../../utils/format"
import Button from "../ui/Button"

export default function Topbar() {
    const { toggleSidebar } = useSidebar()
    const { user, logout } = useAuth()

    return (
        <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
                <button
                    className="glass rounded-xl p-3 md:hidden"
                    onClick={toggleSidebar}
                >
                    <Menu className="h-5 w-5" />
                </button>
                <div>
                    <p className="text-2xl font-semibold">Welcome Back {user?.name || "John Abram"}</p>
                    <p className="text-sm text-[var(--muted)]">Extensive SMM background demo panel</p>
                </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="glass flex h-12 items-center gap-3 rounded-2xl px-4">
                    <Search className="h-4 w-4 text-slate-400" />
                    <input
                        className="w-full bg-transparent text-sm outline-none sm:w-56"
                        placeholder="Search in Service"
                    />
                </div>

                <div className="glass flex h-12 items-center gap-2 rounded-2xl px-4">
                    <Wallet className="h-4 w-4 text-[var(--primary)]" />
                    <span className="text-sm font-medium">${formatMoney(user?.balance || 0)}</span>
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                </div>

                <Button variant="secondary" className="h-12 rounded-2xl px-4" onClick={logout}>
                    My Account
                </Button>
            </div>
        </header>
    )
}