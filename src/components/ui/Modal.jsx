export default function Modal({ open, title, onClose, children }) {
    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="glass w-full max-w-lg rounded-3xl p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <button className="text-sm text-slate-300" onClick={onClose}>Close</button>
                </div>
                {children}
            </div>
        </div>
    )
}