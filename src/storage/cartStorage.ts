import type { Cart } from "../types"

const cartKey = "code-smell-shopping-cart"
let memoryCart: Cart | undefined

function isCart(value: unknown): value is Cart {
    if (
        typeof value !== "object" ||
        value === null ||
        Array.isArray(value)
    ) {
        return false
    }

    return Object.values(value).every(function (quantity: unknown) {
        return (
            typeof quantity === "number" &&
            Number.isInteger(quantity) &&
            quantity >= 0
        )
    })
}

export function loadCart(): Cart {
    if (memoryCart) return memoryCart
    try {
        const value: unknown = JSON.parse(
            localStorage.getItem(cartKey) ?? "{}"
        )

        if (isCart(value)) {
            return value
        } else {
            return {}
        }
    } catch {
        return {}
    }
}

export function watchCart(refresh: () => void) {
    function onStorage(event: StorageEvent) {
        if (event.key === cartKey || event.key === null) refresh()
    }

    window.addEventListener("storage", onStorage)
    window.addEventListener("pageshow", refresh)
    return () => {
        window.removeEventListener("storage", onStorage)
        window.removeEventListener("pageshow", refresh)
    }
}

export async function withCartLock(update: () => boolean): Promise<boolean> {
    if (!navigator.locks) return update()
    return navigator.locks.request(cartKey, update)
}

export function saveCart(cart: Cart): void {
    if (memoryCart) {
        memoryCart = cart
        return
    }
    try {
        localStorage.setItem(cartKey, JSON.stringify(cart))
    } catch {
        // Keep subsequent edits in this tab if browser storage is unavailable.
        memoryCart = cart
    }
}
