import { useEffect, useRef, useState } from "react"
import CaretLeftIcon from "./icons/CaretLeftIcon"
import SectionLink from "./SectionLink"
import type { Category } from "../types"
import CategoryMenuItem from "./CategoryMenuItem"

type CategoryMenuProps = {
    categories: Category[]
    categoryId: number | null
    isMobile?: boolean
}

export default function CategoryMenu({
    categories,
    categoryId,
    isMobile = false
}: CategoryMenuProps) {
    const menu = useRef<HTMLLIElement>(null)
    const [dismissed, setDismissed] = useState(false)

    useEffect(() => {
        if (isMobile) return
        function onEscape(event: KeyboardEvent) {
            const root = menu.current
            if (event.key !== "Escape" || !root?.matches(":hover, :focus-within")) return
            if (root.contains(document.activeElement)) {
                root.querySelector("a")?.focus({ preventScroll: true })
            }
            setDismissed(true)
        }
        document.addEventListener("keydown", onEscape)
        return () => document.removeEventListener("keydown", onEscape)
    }, [isMobile])

    const title = (
        <>
            دسته‌بندی کالاها
            <CaretLeftIcon className="category-menu__chevron menu-chevron" size={16} />
        </>
    )

    const links = (
        <ul className={isMobile ? "mobile-categories" : "category-menu__list"} hidden={!isMobile && dismissed}>
            {categories.map(function (category) {
                return (
                    <CategoryMenuItem
                        key={category.id}
                        category={category}
                        isActive={categoryId === category.id}
                    />
                )
            })}
        </ul>
    )

    return (
        <li
            ref={menu}
            className="category-menu"
            onMouseEnter={() => setDismissed(false)}
            onFocus={() => setDismissed(false)}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setDismissed(true)
            }}
            onClick={(event) => {
                if (!isMobile && event.target instanceof Element && event.target.closest("a")) {
                    setDismissed(true)
                }
            }}
            onKeyDown={(event) => {
                if (!isMobile && event.key === "ArrowDown" && dismissed) {
                    event.preventDefault()
                    setDismissed(false)
                }
            }}
        >
            {isMobile ? (
                <details className="mobile-category-menu">
                    <summary className="category-menu__toggle">{title}</summary>
                    {links}
                </details>
            ) : (
                <>
                    <SectionLink className="category-menu__toggle" href="#categories">
                        {title}
                    </SectionLink>
                    {links}
                </>
            )}
        </li>
    )
}
