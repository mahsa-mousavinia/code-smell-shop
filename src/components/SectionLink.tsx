import { useLinkProps } from "@tanstack/react-router"
import type { ComponentProps } from "react"

type SectionLinkProps = ComponentProps<"a"> & {
    href: string
    categoryId?: number | null | undefined
}

function HomeSectionLink({ href, target, categoryId, ...props }: SectionLinkProps) {
    const linkProps = useLinkProps({
        ...props,
        ...(target === undefined ? {} : { target }),
        to: "/",
        search: (previous) => {
            if (href === "#offers") return {}
            const cat = categoryId === undefined ? previous.cat : categoryId
            return {
                ...(previous.q ? { q: previous.q } : {}),
                ...(typeof cat === "number" ? { cat } : {})
            }
        },
        hash: href.slice(1)
    })
    return <a {...linkProps} aria-current={props["aria-current"]} />
}

export default function SectionLink({ categoryId, ...props }: SectionLinkProps) {
    return props.href.startsWith("#")
        ? <HomeSectionLink {...props} categoryId={categoryId} />
        : <a {...props} />
}
