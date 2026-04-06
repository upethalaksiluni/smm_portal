export function formatMoney(value) {
    return new Intl.NumberFormat("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(Number(value || 0))
}

export function formatNumber(value) {
    return new Intl.NumberFormat("en-US").format(Number(value || 0))
}

export function shortDate(value) {
    return new Date(value).toLocaleDateString()
}