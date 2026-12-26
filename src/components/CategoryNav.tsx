import SectionLink from "./SectionLink"
import type { Category, Link } from "../types"
import CategoryMenu from "./CategoryMenu"

type CategoryNavProps = {
    categories: Category[]
    menu: Link[]
    categoryId: number | null
    isMobile?: boolean
}

export default function CategoryNav({
    categories,
    menu,
    categoryId,
    isMobile = false
}: CategoryNavProps) {
    return (
        <nav
            className={isMobile ? "mobile-nav" : "site-nav"}
            aria-label={isMobile ? "منوی اصلی موبایل" : "منوی اصلی"}
        >
            <ul className="site-nav__list container">
                <CategoryMenu
                    categories={categories}
                    categoryId={categoryId}
                    isMobile={isMobile}
                />
                {menu.map(function (entry) {
                    const category = categories.find(function (item) {
                        return entry.href === "#" + item.slug
                    })

                    return (
                        <li key={entry.href}>
                            <SectionLink
                                className="site-nav__link"
                                href={category ? "#products" : entry.href}
                                categoryId={category?.id}
                            >
                                {entry.label}
                            </SectionLink>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}