import {
    ShoppingCart,
    Layers3,
    ClipboardList,
    Wallet,
    Ticket,
    RefreshCw,
    Users,
    Network,
    Code2,
    Package2,
    LayoutDashboard,
    ShieldCheck,
    CreditCard,
} from "lucide-react"
import { ROUTES } from "./routes"

export const userMenu = [
    { label: "Dashboard", path: ROUTES.DASHBOARD, icon: LayoutDashboard },
    { label: "New Order", path: ROUTES.NEW_ORDER, icon: ShoppingCart },
    { label: "Services", path: ROUTES.SERVICES, icon: Layers3 },
    { label: "Order", path: ROUTES.ORDERS, icon: ClipboardList },
    { label: "Add Funds", path: ROUTES.ADD_FUNDS, icon: Wallet },
    { label: "Tickets", path: ROUTES.TICKETS, icon: Ticket },
    { label: "Update", path: ROUTES.UPDATES, icon: RefreshCw },
    { label: "Affiliates", path: ROUTES.AFFILIATES, icon: Users },
    { label: "Child Panel", path: ROUTES.CHILD_PANEL, icon: Network },
    { label: "API", path: ROUTES.API_DOCS, icon: Code2 },
    { label: "Mass Order", path: ROUTES.MASS_ORDER, icon: Package2 },
]

export const adminMenu = [
    { label: "Admin Dashboard", path: ROUTES.ADMIN, icon: ShieldCheck },
    { label: "Orders", path: ROUTES.ADMIN_ORDERS, icon: ClipboardList },
    { label: "Users", path: ROUTES.ADMIN_USERS, icon: Users },
    { label: "Payments", path: ROUTES.ADMIN_PAYMENTS, icon: CreditCard },
]