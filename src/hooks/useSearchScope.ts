import { useMatch, useNavigate } from "@tanstack/react-router"
import { useCatalog } from "./useCatalog"

export function useSearchScope() {
    const { state, catalogControls } = useCatalog()
    const listing = useMatch({ from: "/plp/$carouselId", shouldThrow: false })
    const results = listing?.params.carouselId === "search-results" ? listing.search : null
    const navigate = useNavigate()
    const categoryId = results ? results.cat : catalogControls.categoryId
    const category = state.status === "success"
        ? state.data.categories.find((item) => item.id === categoryId)
        : undefined
    const query = results ? results.q ?? "" : catalogControls.query

    function onQuery(value: string) {
        if (results) catalogControls.onPick(category?.id ?? null)
        catalogControls.onQuery(value)
        if (results && !value.trim()) void navigate({ to: "/" })
    }

    function clearCategory() {
        catalogControls.onPick(null)
        if (results) {
            void navigate({
                to: "/plp/$carouselId",
                params: { carouselId: "search-results" },
                search: { q: query, sort: results.sort }
            })
        }
    }

    return { query, category, onQuery, clearCategory }
}
