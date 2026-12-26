import MenuIcon from "./icons/MenuIcon"
import { Link, useLocation } from "@tanstack/react-router"
import { useEffect, useRef, type MouseEvent } from "react"
import { useCartStore } from "../hooks/useCartStore"
import type { ShopData } from "../types"
import type { CatalogControls } from "../hooks/useCatalog"
import BrandLogo from "./icons/BrandLogo"
import CategoryNav from "./CategoryNav"
import CartButton from "./CartButton"
import CartPanel from "./CartPanel"
import Announcement from "./Announcement"
import SearchBox from "./SearchBox"
import ThemeToggle from "./ThemeToggle"

type HeaderProps = {
    data: ShopData
    catalogControls: CatalogControls
}

function closeMobileMenu(event: MouseEvent<HTMLDetailsElement>): void {
    if (event.target instanceof Element && event.target.closest("a[href]")) {
        event.currentTarget.open = false
        event.currentTarget.querySelector("summary")?.focus({ preventScroll: true })
    }
}

export default function Header({ data, catalogControls }: HeaderProps) {
    const { categories, shop } = data
    const { categoryId, onPick } = catalogControls
    const mobileMenu = useRef<HTMLDetailsElement>(null)
    const href = useLocation({ select: (location) => location.href })
    const closeCart = useCartStore((store) => store.closeCart)

    useEffect(() => {
        closeCart()
        if (mobileMenu.current) mobileMenu.current.open = false
    }, [href, catalogControls.query, closeCart])

    useEffect(() => {
        function handleOutsideClick(event: Event) {
            const target = event.target
            if (!(target instanceof Element)) return
            if (!target.closest("#cart, #cart-button")) closeCart()
            const menu = mobileMenu.current
            if (menu?.open && !menu.contains(target)) menu.open = false
        }

        function handleEscape(event: KeyboardEvent) {
            if (event.key !== "Escape") return
            if (useCartStore.getState().cartOpen) {
                closeCart()
                document.getElementById("cart-button")?.focus({ preventScroll: true })
            } else if (mobileMenu.current?.open) {
                mobileMenu.current.open = false
                mobileMenu.current.querySelector("summary")?.focus({ preventScroll: true })
            }
        }

        document.addEventListener("click", handleOutsideClick, true)
        document.addEventListener("keydown", handleEscape)
        return () => {
            document.removeEventListener("click", handleOutsideClick, true)
            document.removeEventListener("keydown", handleEscape)
        }
    }, [closeCart])

    const navigationProps = {
        categories,
        menu: shop.menu,
        categoryId,
        onPick,
        onQuery: catalogControls.onQuery
    }

    return (
        <header className="site-header">
            <Announcement notice={shop.notice} />
            <div className="site-header__bar container" id="header-bar">
                <Link className="brand" to="/" hash="top" onClick={() => catalogControls.onQuery("")}>
                    <BrandLogo />
                    <span className="brand__text" id="brand-text">
                        <strong className="brand__name">
                            سوپرمارکت بوی کد
                        </strong>
                        <span className="brand__tagline">{shop.slogan}</span>
                    </span>
                </Link>
                <SearchBox />
                <div className="header-actions">
                    <CartButton products={data.products} />
                    <ThemeToggle />
                </div>
                <details ref={mobileMenu} className="mobile-menu" id="mobile-menu" onClick={closeMobileMenu}>
                    <summary className="menu-toggle" aria-label="منوی اصلی">
                        <MenuIcon />
                    </summary>
                    <CategoryNav {...navigationProps} isMobile />
                </details>
            </div>
            <CategoryNav {...navigationProps} />
            <CartPanel products={data.products} offers={data.offers} stock={data.stock.items} />
        </header>
    )
}
