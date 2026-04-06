import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

export default function AppShell({ children }) {
    return (
        <div className="min-h-screen">
            <Sidebar />
            <main className="min-h-screen px-4 py-4 md:ml-[280px] md:px-8 md:py-6">
                <Topbar />
                {children}
            </main>
        </div>
    )
}