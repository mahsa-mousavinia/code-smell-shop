export const firstOrderOffer = {
    code: "SMELL100",
    minimum: 400_000,
    amount: 100_000
}

export function getFirstOrderDiscount(code: string, subtotal: number, hasOrdered: boolean) {
    if (code.trim().toUpperCase() !== firstOrderOffer.code) {
        return { amount: 0, error: "کد تخفیف معتبر نیست." }
    }
    if (hasOrdered) {
        return { amount: 0, error: "این کد فقط برای اولین سفارش است." }
    }
    if (subtotal <= firstOrderOffer.minimum) {
        const minimum = firstOrderOffer.minimum.toLocaleString("fa-IR")
        return { amount: 0, error: "جمع کالاها باید بیشتر از " + minimum + " تومان باشد." }
    }
    return { amount: firstOrderOffer.amount, error: "" }
}
