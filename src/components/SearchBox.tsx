import CloseIcon from "./icons/CloseIcon"
import SearchIcon from "./icons/SearchIcon"
import { useRef, type ChangeEvent } from "react"
import { useSearchScope } from "../hooks/useSearchScope"

export default function SearchBox() {
    const { query, category, onQuery, clearCategory } = useSearchScope()
    const input = useRef<HTMLInputElement>(null)
    return (
        <div className="search" id="search-root" role="search">
            <label className="sr-only" htmlFor="product-search">
                {category ? "جستجوی کالا در دسته ی " + category.name : "جستجوی کالا"}
            </label>
            <SearchIcon className="search__icon" />
            <input
                ref={input}
                className="search__input"
                id="product-search"
                type="search"
                placeholder="جستجوی کالا..."
                value={query}
                onChange={function (event: ChangeEvent<HTMLInputElement>) {
                    onQuery(event.currentTarget.value)
                }}
            />
            {query && (
                <button
                    className="search__clear-query"
                    type="button"
                    aria-label="پاک کردن عبارت جستجو"
                    onClick={() => {
                        onQuery("")
                        input.current?.focus({ preventScroll: true })
                    }}
                >
                    <CloseIcon />
                </button>
            )}
            {category && (
                <button
                    className="search__category"
                    type="button"
                    aria-label={"حذف فیلتر دسته ی " + category.name}
                    onClick={() => {
                        clearCategory()
                        input.current?.focus()
                    }}
                >
                    {category.name}
                    <CloseIcon className="search__clear" size={16} />
                </button>
            )}
        </div>
    )
}
