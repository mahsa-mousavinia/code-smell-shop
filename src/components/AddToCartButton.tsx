import PlusIcon from "./icons/PlusIcon"
import { showCartToast } from "./showCartToast"
import type { ProductCardData } from "../types"
import { useCartStore } from "../hooks/useCartStore"

type AddToCartButtonProps = {
    product: ProductCardData
    onAdd: (id: number) => Promise<boolean>
}

export default function AddToCartButton({
    product,
    onAdd
}: AddToCartButtonProps) {
    const canAdd = useCartStore(function (store) {
        const quantity = store.cart[String(product.id)] ?? 0
        return quantity < product.stockQuantity
    })
    const buttonText = canAdd
        ? "افزودن به سبد خرید"
        : product.stockQuantity <= 0 ? "ناموجود" : "حداکثر تعداد مجاز"

    return (
        <button
            className="button button--secondary button--block"
            type="button"
            disabled={!canAdd}
            aria-label={product.name + ": " + buttonText}
            onClick={async function () {
                if (await onAdd(product.id)) {
                    showCartToast("به سبد خرید اضافه شد")
                }
            }}
        >
            {canAdd && <PlusIcon />}
            <span>{buttonText}</span>
        </button>
    )
}
