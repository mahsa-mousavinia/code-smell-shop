import toast from "react-hot-toast"

export function showCartToast(message: string) {
    const mobile = window.matchMedia("(max-width: 760px)").matches
    toast.success(message, {
        id: "cart-update",
        duration: 2000,
        position: mobile ? "bottom-center" : "top-center"
    })
}
