import { useSearchScope } from "../hooks/useSearchScope"

export default function EmptySearch() {
    const { category, query, clearCategory } = useSearchScope()

    if (!category || !query.trim()) {
        return <p className="catalog-status" role="status">کالایی پیدا نشد!</p>
    }

    return (
        <div className="catalog-status">
            <p role="status">
                کالایی با عنوان «<bdi>{query.trim()}</bdi>» در دسته ی {category.name} پیدا نشد.
            </p>
            <button type="button" className="button button--primary button--route" onClick={clearCategory}>
                جستجو در همه دسته‌ها
            </button>
        </div>
    )
}
