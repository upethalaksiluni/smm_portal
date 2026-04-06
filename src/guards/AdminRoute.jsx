import { Navigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { ROUTES } from "../constants/routes"

export default function AdminRoute({ children }) {
    const { user } = useAuth()
    if (!user) return <Navigate to={ROUTES.LOGIN} replace />
    if (user.role !== "admin") return <Navigate to={ROUTES.DASHBOARD} replace />
    return children
}