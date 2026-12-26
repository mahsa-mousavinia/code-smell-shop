import { useLayoutEffect } from "react"
import { useLocation } from "@tanstack/react-router"
import type { ListingSearch } from "../catalog/shopPageData"
import type { CarouselWithProducts, ShopData } from "../types"
import type { CatalogControls } from "../hooks/useCatalog"
import Hero from "./Hero"
import Categories from "./Categories"
import Promos from "./Promos"
import ProductGrid from "./ProductGrid"
import Guide from "./Guide"
import Footer from "./Footer"
import { SaleCountdownPanel, type CountdownControls } from "./SaleCountdown"

type ShopPageProps = {
    data: ShopData
    carousels: CarouselWithProducts[]
    catalogControls: CatalogControls
    countdownControls: CountdownControls
}

export default function ShopPage({
    data,
    carousels,
    catalogControls,
    countdownControls
}: ShopPageProps) {
    const { categoryId, query } = catalogControls
    const searchText = query.trim()
    const search: ListingSearch = { sort: "default", q: searchText }
    if (categoryId !== null) search.cat = categoryId
    const isSearching = searchText !== ""
    const hash = useLocation({ select: (location) => location.hash })

    useLayoutEffect(() => {
        if (hash === "products") {
            // The router may have tried to scroll before the catalog finished loading.
            document.getElementById("products")?.scrollIntoView({ behavior: "instant" })
        } else if (searchText && !hash) {
            window.scrollTo({ top: 0, behavior: "instant" })
        }
    }, [hash, searchText, categoryId])

    return (
        <>
            <main id="main-content" tabIndex={-1}>
                {isSearching && <ProductGrid carousels={carousels} search={search} />}
                <Hero
                    hero={data.home.hero}
                    shop={data.shop}
                    categories={data.categories}
                />
                <Categories categories={data.categories} />
                <SaleCountdownPanel {...countdownControls} />
                <Promos home={data.home} categories={data.categories} />
                {!isSearching && <ProductGrid carousels={carousels} />}
                <Guide shop={data.shop} />
            </main>
            <Footer categories={data.categories} shop={data.shop} />
        </>
    )
}
