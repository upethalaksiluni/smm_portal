import { createContext, useMemo, useState } from "react"

export const UIContext = createContext(null)

export function UIProvider({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const value = useMemo(
        () => ({
            sidebarOpen,
            setSidebarOpen,
            toggleSidebar: () => setSidebarOpen((v) => !v),
            closeSidebar: () => setSidebarOpen(false),
        }),
        [sidebarOpen]
    )

    return <UIContext.Provider value={value}>{children}</UIContext.Provider>
}