import { Link } from "react-router-dom"
import RegisterForm from "../../components/forms/RegisterForm"
import { ROUTES } from "../../constants/routes"

export default function RegisterPage() {
    return (
        <div className="mx-auto max-w-md">
            <p className="mb-2 text-sm text-[var(--primary)]">Get started</p>
            <h1 className="mb-2 text-3xl font-semibold">Create your account</h1>
            <p className="mb-8 text-sm text-[var(--muted)]">
                Register a new demo account and enter the dashboard instantly.
            </p>
            <RegisterForm />
            <p className="mt-6 text-sm text-[var(--muted)]">
                Already have an account?{" "}
                <Link className="text-[var(--primary)]" to={ROUTES.LOGIN}>
                    Login
                </Link>
            </p>
        </div>
    )
}