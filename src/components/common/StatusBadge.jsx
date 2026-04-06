import Badge from "../ui/Badge"

export default function StatusBadge({ status }) {
    const map = {
        Completed: "green",
        Approved: "green",
        Pending: "yellow",
        Processing: "blue",
        Rejected: "red",
        Blocked: "red",
        Active: "blue",
    }

    return <Badge tone={map[status] || "default"}>{status}</Badge>
}