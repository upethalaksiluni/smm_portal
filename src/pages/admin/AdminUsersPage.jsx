import SectionTitle from "../../components/common/SectionTitle"
import PageCard from "../../components/common/PageCard"
import UsersTable from "../../components/tables/UsersTable"

export default function AdminUsersPage() {
    return (
        <div className="space-y-6">
            <SectionTitle title="Admin Users" subtitle="Manage platform users and balances" />
            <PageCard title="Users">
                <UsersTable />
            </PageCard>
        </div>
    )
}