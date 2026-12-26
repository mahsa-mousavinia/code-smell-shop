import { create } from "zustand"
import type { Cart } from "../types"
import { addToCart, decreaseFromCart, removeFromCart } from "../cart/cartRules"
import { loadCart, saveCart } from "../storage/cartStorage"

type CartState = {
    cart: Cart
    cartOpen: boolean
    add: (id: number, stockQuantity: number) => boolean
    decrease: (id: number) => void
    remove: (id: number) => void
    clear: () => void
    toggle: () => void
    closeCart: () => void
}

export const useCartStore = create<CartState>()(function (set, get) {
    return {
        cart: loadCart(),
        cartOpen: false,
        add: function (id, stockQuantity) {
            const { cart } = get()
            const quantity = cart[String(id)] ?? 0
            if (quantity >= stockQuantity) {
                return false
            }
            set({ cart: addToCart(cart, { id, quantity: 1 }) })
            return true
        },
        decrease: function (id) {
            set(function (state) {
                return { cart: decreaseFromCart(state.cart, id) }
            })
        },
        remove: function (id) {
            set(function (state) {
                return {
                    cart: removeFromCart(state.cart, id)
                }
            })
        },
        clear: function () {
            set({ cart: {}, cartOpen: false })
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

useCartStore.subscribe(function (state, previousState) {
    if (state.cart !== previousState.cart) {
        saveCart(state.cart)
    }
})
