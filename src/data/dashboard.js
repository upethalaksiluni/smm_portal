export const dashboardStats = [
    { label: "Total Orders", value: 1650375, tone: "blue" },
    { label: "Current Balance", value: 0, tone: "purple" },
    { label: "My Spent", value: 0, tone: "green" },
]

export const recentOrders = [
    {
        id: "ORD-1001",
        service: "Telegram Members",
        link: "https://t.me/sample",
        quantity: 5000,
        charge: 2.1,
        status: "Completed",
        date: "2025-04-12",
    },
    {
        id: "ORD-1002",
        service: "Instagram Likes",
        link: "https://instagram.com/p/sample",
        quantity: 300,
        charge: 0.54,
        status: "Pending",
        date: "2025-04-13",
    },
    {
        id: "ORD-1003",
        service: "YouTube Views",
        link: "https://youtube.com/watch?v=abc",
        quantity: 10000,
        charge: 6.9,
        status: "Processing",
        date: "2025-04-13",
    },
]

export const paymentMethods = [
    "PayHere",
    "PayPal",
    "Payoneer",
    "Card Payment",
]