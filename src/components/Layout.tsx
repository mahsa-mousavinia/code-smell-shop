import { Link, Outlet, useMatch } from "@tanstack/react-router"
import { useEffect } from "react"
import { syncCartTabs } from "../hooks/useCartStore"
import { Toaster } from "react-hot-toast"
import { CatalogContext, useLoadCatalog } from "../hooks/useCatalog"
import { useThemeStore } from "../hooks/useThemeStore"
import Header from "./Header"

export default function Layout() {
    useEffect(syncCartTabs, [])
    const theme = useThemeStore((state) => state.theme)
    const catalog = useLoadCatalog()
    const home = useMatch({ from: "/", shouldThrow: false })
    const listing = useMatch({ from: "/plp/$carouselId", shouldThrow: false })
    const search = listing?.params.carouselId === "search-results" ? listing.search : home?.search
    const catalogControls = { categoryId: search?.cat ?? null, query: search?.q ?? "" }
    const data = catalog.state.status === "success" ? catalog.state.data : null

    return (
        <CatalogContext.Provider value={{ ...catalog, catalogControls }}>
            <div className="app" data-theme={theme}>
                <Link
                    className="skip-link"
                    to="."
                    search={true}
                    hash="main-content"
                    onClick={() => document.getElementById("main-content")?.focus()}
                >
                    پرش به محتوای اصلی
                </Link>
                {data && <Header data={data} catalogControls={catalogControls} />}
                <Outlet />
                <Toaster
                    toastOptions={{
                        style: {
                            direction: "rtl",
                            background: "var(--color-surface)",
                            color: "var(--color-text)"
                        }
                    }}
                />
            </div>
        </CatalogContext.Provider>
    )
}
