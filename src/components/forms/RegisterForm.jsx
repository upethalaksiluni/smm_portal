import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Input from "../ui/Input"
import Button from "../ui/Button"
import { useAuth } from "../../hooks/useAuth"
import { ROUTES } from "../../constants/routes"

export default function RegisterForm() {
    const navigate = useNavigate()
    const { register } = useAuth()
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
    })

    const onSubmit = (e) => {
        e.preventDefault()
        register(form)
        navigate(ROUTES.DASHBOARD)
    }

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Name</label>
                <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                />
            </div>
            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Email</label>
                <Input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email address"
                />
            </div>
            <div>
                <label className="mb-2 block text-sm text-[var(--muted)]">Password</label>
                <Input
                    type="password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Password"
                />
            </div>
            <Button type="submit" className="w-full">
                Create Account
            </Button>
        </form>
    )
}