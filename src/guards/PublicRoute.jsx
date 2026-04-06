import { Navigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { ROUTES } from "../constants/routes"

export default function PublicRoute({ children }) {
    const { user } = useAuth()
    if (!user) return children
    return <Navigate to={user.role === "admin" ? ROUTES.ADMIN : ROUTES.DASHBOARD} replace />
}