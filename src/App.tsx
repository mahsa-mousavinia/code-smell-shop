import {
    createHashHistory,
    createRootRoute,
    createRoute,
    createRouter,
    RouterProvider
} from "@tanstack/react-router"
import type { ListingSearch } from "./catalog/shopPageData"
import Layout from "./components/Layout"
import CheckoutPage from "./components/pages/CheckoutPage"
import HomePage from "./components/pages/HomePage"
import NotFound from "./components/pages/NotFound"
import PlpPage from "./components/pages/PlpPage"
import ProductPage from "./components/pages/ProductPage"

const rootRoute = createRootRoute({
    component: Layout,
    notFoundComponent: NotFound
})

const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    validateSearch: readHomeSearch,
    component: HomePage
})

function readHomeSearch(params: Record<string, unknown>): Pick<ListingSearch, "q" | "cat"> {
    const search: Pick<ListingSearch, "q" | "cat"> = {}
    if (typeof params.q === "string" || typeof params.q === "number") search.q = String(params.q)
    if (typeof params.cat === "number" && Number.isSafeInteger(params.cat)) search.cat = params.cat
    return search
}

function readListingSearch(params: Record<string, unknown>): ListingSearch {
    return { ...readHomeSearch(params), sort: params.sort === "price" ? "price" : "default" }
}

const plpRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/plp/$carouselId",
    validateSearch: readListingSearch,
    component: PlpPage
})

const productRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/product/$productId",
    component: ProductPage
})

const checkoutRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/checkout",
    component: CheckoutPage
})

const router = createRouter({
    routeTree: rootRoute.addChildren([homeRoute, plpRoute, productRoute, checkoutRoute]),
    history: createHashHistory()
})

declare module "@tanstack/react-router" {
    interface Register {
        router: typeof router
    }
}

export default function App() {
    return <RouterProvider router={router} />
}
