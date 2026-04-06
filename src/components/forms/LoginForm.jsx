import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Input from "../ui/Input"
import Button from "../ui/Button"
import { useAuth } from "../../hooks/useAuth"
import { ROUTES } from "../../constants/routes"

export default function LoginForm() {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [form, setForm] = useState({
        email: "john@example.com",
        password: "123456",
    })

    const onSubmit = (e) => {
        e.preventDefault()
        const user = login(form)
        navigate(user.role === "admin" ? ROUTES.ADMIN : ROUTES.DASHBOARD)
    }

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Email</label>
                <Input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="john@example.com"
                />
            </div>
            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Password</label>
                <Input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Enter password"
                />
            </div>
            <Button type="submit" className="w-full">
                Sign In
            </Button>
            <p className="text-xs text-[var(--muted)]">
                Use admin@example.com to open admin demo
            </p>
        </form>
    )
}