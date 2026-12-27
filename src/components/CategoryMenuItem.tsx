import SectionLink from "./SectionLink"
import type { Category } from "../types"

type CategoryMenuItemProps = {
    category: Category
    isActive: boolean
}

export default function CategoryMenuItem({
    category,
    isActive
}: CategoryMenuItemProps) {
    return (
        <li>
            <SectionLink
                className="menu-link"
                href="#products"
                aria-current={isActive ? "true" : undefined}
                categoryId={category.id}
            >
                <span
                    className="menu-link__icon category-visual"
                    style={{ backgroundColor: category.color }}
                    aria-hidden="true"
                >
                    <span className="category-icon__emoji">
                        {category.emoji}
                    </span>
                </span>
                {category.name}
            </SectionLink>
        </li>
    )
}