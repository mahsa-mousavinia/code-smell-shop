import { useMatch, useNavigate } from "@tanstack/react-router"
import { useCatalog } from "./useCatalog"

export function useSearchScope() {
    const { state, catalogControls } = useCatalog()
    const listing = useMatch({ from: "/plp/$carouselId", shouldThrow: false })
    const results = listing?.params.carouselId === "search-results" ? listing.search : null
    const navigate = useNavigate()
    const { categoryId, query } = catalogControls
    const category = state.status === "success"
        ? state.data.categories.find((item) => item.id === categoryId)
        : undefined

    function onQuery(value: string) {
        void navigate({
            to: "/",
            search: {
                ...(value ? { q: value } : {}),
                ...(category ? { cat: category.id } : {})
            },
            replace: !results && Boolean(query),
            resetScroll: false
        })
    }

    function clearCategory() {
        if (results) {
            void navigate({
                to: "/plp/$carouselId",
                params: { carouselId: "search-results" },
                search: { q: query, sort: results.sort }
            })
        } else {
            void navigate({ to: "/", search: query ? { q: query } : {} })
        }
    }

    return { query, category, onQuery, clearCategory }
}
