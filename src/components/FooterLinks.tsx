import CaretLeftIcon from "./icons/CaretLeftIcon"
import SectionLink from "./SectionLink"
import type { Link } from "../types"

type FooterLinksProps = {
    title: string
    headingId: string
    entries: (Link & { categoryId?: number })[]
    onPick?: (id: number) => void
}

export default function FooterLinks({
    title,
    headingId,
    entries,
    onPick
}: FooterLinksProps) {
    return (
        <nav className="footer-column" aria-labelledby={headingId}>
            <h2 className="footer-column__title" id={headingId}>
                {title}
            </h2>
            <ul className="footer-links">
                {entries.map(function (entry) {
                    return (
                        <li key={entry.categoryId ?? (entry.href + "-" + entry.label)}>
                            <SectionLink
                                className="footer-link"
                                href={entry.href}
                                onClick={function () {
                                    if (entry.categoryId !== undefined && onPick) {
                                        onPick(entry.categoryId)
                                    }
                                }}
                            >
                                <CaretLeftIcon className="footer-link__icon" size={13} />
                                {entry.label}
                            </SectionLink>
                        </li>
                    )
                })}
            </ul>
        </nav>
    )
}