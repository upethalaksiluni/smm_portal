import { Navigate, Route, Routes } from "react-router-dom"
import { ROUTES } from "../constants/routes"
import ProtectedRoute from "../guards/ProtectedRoute"
import PublicRoute from "../guards/PublicRoute"
import AdminRoute from "../guards/AdminRoute"
import AuthLayout from "../layouts/AuthLayout"
import DashboardLayout from "../layouts/DashboardLayout"
import LoginPage from "../pages/auth/LoginPage"
import RegisterPage from "../pages/auth/RegisterPage"
import LandingPage from "../pages/public/LandingPage"
import UserDashboardPage from "../pages/dashboard/UserDashboardPage"
import ServicesPage from "../pages/dashboard/ServicesPage"
import NewOrderPage from "../pages/dashboard/NewOrderPage"
import OrdersPage from "../pages/dashboard/OrdersPage"
import AddFundsPage from "../pages/dashboard/AddFundsPage"
import TicketsPage from "../pages/dashboard/TicketsPage"
import UpdatesPage from "../pages/dashboard/UpdatesPage"
import AffiliatesPage from "../pages/dashboard/AffiliatesPage"
import ChildPanelPage from "../pages/dashboard/ChildPanelPage"
import ApiDocsPage from "../pages/dashboard/ApiDocsPage"
import MassOrderPage from "../pages/dashboard/MassOrderPage"
import AdminDashboardPage from "../pages/admin/AdminDashboardPage"
import AdminOrdersPage from "../pages/admin/AdminOrdersPage"
import AdminUsersPage from "../pages/admin/AdminUsersPage"
import AdminPaymentsPage from "../pages/admin/AdminPaymentsPage"

export default function AppRouter() {
    return (
        <Routes>
            <Route path={ROUTES.HOME} element={<LandingPage />} />

            <Route
                path={ROUTES.LOGIN}
                element={
                    <PublicRoute>
                        <AuthLayout>
                            <LoginPage />
                        </AuthLayout>
                    </PublicRoute>
                }
            />

            <Route
                path={ROUTES.REGISTER}
                element={
                    <PublicRoute>
                        <AuthLayout>
                            <RegisterPage />
                        </AuthLayout>
                    </PublicRoute>
                }
            />

            <Route
                element={
                    <ProtectedRoute>
                        <DashboardLayout />
                    </ProtectedRoute>
                }
            >
                <Route path={ROUTES.DASHBOARD} element={<UserDashboardPage />} />
                <Route path={ROUTES.NEW_ORDER} element={<NewOrderPage />} />
                <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
                <Route path={ROUTES.ORDERS} element={<OrdersPage />} />
                <Route path={ROUTES.ADD_FUNDS} element={<AddFundsPage />} />
                <Route path={ROUTES.TICKETS} element={<TicketsPage />} />
                <Route path={ROUTES.UPDATES} element={<UpdatesPage />} />
                <Route path={ROUTES.AFFILIATES} element={<AffiliatesPage />} />
                <Route path={ROUTES.CHILD_PANEL} element={<ChildPanelPage />} />
                <Route path={ROUTES.API_DOCS} element={<ApiDocsPage />} />
                <Route path={ROUTES.MASS_ORDER} element={<MassOrderPage />} />
            </Route>

            <Route
                element={
                    <AdminRoute>
                        <DashboardLayout />
                    </AdminRoute>
                }
            >
                <Route path={ROUTES.ADMIN} element={<AdminDashboardPage />} />
                <Route path={ROUTES.ADMIN_ORDERS} element={<AdminOrdersPage />} />
                <Route path={ROUTES.ADMIN_USERS} element={<AdminUsersPage />} />
                <Route path={ROUTES.ADMIN_PAYMENTS} element={<AdminPaymentsPage />} />
            </Route>

            <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
        </Routes>
    )
}