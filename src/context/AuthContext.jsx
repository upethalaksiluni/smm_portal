import { createContext, useEffect, useMemo, useState } from "react"

export const AuthContext = createContext(null)

const demoUsers = {
    user: {
        id: "u1",
        name: "John Abram",
        email: "john@example.com",
        role: "user",
        balance: 0,
    },
    admin: {
        id: "a1",
        name: "Admin User",
        email: "admin@example.com",
        role: "admin",
        balance: 0,
    },
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const raw = localStorage.getItem("smm-demo-auth")
        if (raw) setUser(JSON.parse(raw))
    }, [])

    const login = ({ email }) => {
        const next = email === "admin@example.com" ? demoUsers.admin : demoUsers.user
        localStorage.setItem("smm-demo-auth", JSON.stringify(next))
        setUser(next)
        return next
    }

    const logout = () => {
        localStorage.removeItem("smm-demo-auth")
        setUser(null)
    }

    const register = ({ name, email }) => {
        const next = {
            id: crypto.randomUUID(),
            name,
            email,
            role: "user",
            balance: 0,
        }
        localStorage.setItem("smm-demo-auth", JSON.stringify(next))
        setUser(next)
        return next
    }

    const value = useMemo(() => ({ user, login, logout, register }), [user])

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}