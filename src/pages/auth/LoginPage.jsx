import { Link } from "react-router-dom"
import LoginForm from "../../components/forms/LoginForm"
import { ROUTES } from "../../constants/routes"

export default function LoginPage() {
    return (
        <div className="mx-auto max-w-md">
            <p className="mb-2 text-sm text-[var(--primary)]">Welcome back</p>
            <h1 className="mb-2 text-3xl font-semibold">Sign in to your panel</h1>
            <p className="mb-8 text-sm text-[var(--muted)]">
                User demo: john@example.com
                <br />
                Admin demo: admin@example.com
            </p>
            <LoginForm />
            <p className="mt-6 text-sm text-[var(--muted)]">
                Don’t have an account?{" "}
                <Link className="text-[var(--primary)]" to={ROUTES.REGISTER}>
                    Create account
                </Link>
            </p>
        </div>
    )
}