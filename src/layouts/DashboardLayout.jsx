import AppShell from "../components/common/AppShell"
import { Outlet } from "react-router-dom"

export default function DashboardLayout() {
    return (
        <AppShell>
            <Outlet />
        </AppShell>
    )
}