import { create } from "zustand"
import type { Cart } from "../types"
import { addToCart, decreaseFromCart, removeFromCart } from "../cart/cartRules"
import { hasPreviousOrder, loadCart, recordOrder, saveCart, watchCart, withCartLock } from "../storage/cartStorage"

type CartState = {
    cart: Cart
    cartOpen: boolean
    add: (id: number, stockQuantity: number) => Promise<boolean>
    decrease: (id: number) => Promise<boolean>
    remove: (id: number) => Promise<boolean>
    hasOrdered: boolean
    completeOrder: (expected: Cart, discounted: boolean) => Promise<boolean>
    toggle: () => void
    closeCart: () => void
}

export const useCartStore = create<CartState>()(function (set, get) {
    function updateCart(change: (cart: Cart) => Cart) {
        return withCartLock(() => {
            const current = loadCart()
            const cart = change(current)
            if (cart !== current) saveCart(cart)
            set({ cart })
            return cart !== current
        })
    }

    return {
        cart: loadCart(),
        hasOrdered: hasPreviousOrder(),
        cartOpen: false,
        add: function (id, stockQuantity) {
            return updateCart((cart) => {
                const quantity = cart[String(id)] ?? 0
                if (quantity >= stockQuantity) return cart
                return addToCart(cart, { id, quantity: 1 })
            })
        },
        decrease: function (id) {
            return updateCart((cart) => decreaseFromCart(cart, id))
        },
        remove: function (id) {
            return updateCart((cart) => cart[String(id)] ? removeFromCart(cart, id) : cart)
        },
        completeOrder: function (expected, discounted) {
            return withCartLock(() => {
                const cart = loadCart()
                const hasOrdered = hasPreviousOrder()
                if ((discounted && hasOrdered) || JSON.stringify(cart) !== JSON.stringify(expected)) {
                    set({ cart, hasOrdered })
                    return false
                }
                saveCart({})
                recordOrder()
                set({ cart: {}, cartOpen: false, hasOrdered: true })
                return true
            })
        },
        closeCart: function () {
            if (get().cartOpen) set({ cartOpen: false })
        },
        toggle: function () {
            set(function (state) {
                return {
                    cartOpen: !state.cartOpen
                }
            })
        }
    }
})

export function syncCartTabs() {
    function refresh() {
        useCartStore.setState({ cart: loadCart(), hasOrdered: hasPreviousOrder() })
    }
    const unsubscribe = watchCart(refresh)
    refresh()
    return unsubscribe
}
