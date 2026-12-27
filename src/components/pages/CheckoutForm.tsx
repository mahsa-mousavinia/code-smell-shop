import { useRef, useState, type SubmitEvent } from "react"
import { getFirstOrderDiscount } from "../../cart/firstOrderOffer"
import { checkoutTotals } from "../../cart/cartRules"
import type { Shop } from "../../types"
import { useCartStore } from "../../hooks/useCartStore"
import { useCheckoutDraft } from "../../hooks/useCheckoutDraft"

type CheckoutFormProps = {
    subtotal: number
    shop: Shop
    onComplete: (discount: number) => Promise<void>
    orderError: string
}

export default function CheckoutForm({ subtotal, shop, onComplete, orderError }: CheckoutFormProps) {
    const hasOrdered = useCartStore((store) => store.hasOrdered)
    const { name, mobile, address, code, checked } = useCheckoutDraft()
    const updateDraft = useCheckoutDraft.setState
    const { amount, error } = checked
        ? getFirstOrderDiscount(code, subtotal, hasOrdered)
        : { amount: 0, error: "" }
    const { delivery, total } = checkoutTotals(subtotal, amount, shop)
    const price = (value: number) => value.toLocaleString("fa-IR") + " " + shop.currency
    const codeRef = useRef<HTMLInputElement>(null)
    const [submitted, setSubmitted] = useState(false)
    const nameRef = useRef<HTMLInputElement>(null)
    const mobileRef = useRef<HTMLInputElement>(null)
    const addressRef = useRef<HTMLTextAreaElement>(null)

    const nameError = name.trim() === "" ? "نام و نام خانوادگی را وارد کنید." : ""
    const mobileError = /^(09|۰۹)[0-9۰-۹]{9}$/.test(mobile.trim()) ? "" : "شماره موبایل ۱۱ رقمی با شروع ۰۹ را وارد کنید."
    const addressError = address.trim() === "" ? "نشانی را وارد کنید." : ""

    function submit(event: SubmitEvent<HTMLFormElement>): void {
        event.preventDefault()
        setSubmitted(true)
        if (nameError) {
            nameRef.current?.focus()
        } else if (mobileError) {
            mobileRef.current?.focus()
        } else if (addressError) {
            addressRef.current?.focus()
        } else if (code.trim() && (!checked || error)) {
            updateDraft({ checked: true })
            codeRef.current?.focus()
        } else {
            void onComplete(amount)
        }
    }

    return (
        <form className="checkout-form info-card" noValidate onSubmit={submit}>
            <label htmlFor="checkout-name">نام و نام خانوادگی <span className="checkout-required" aria-hidden="true">*</span></label>
            <input
                id="checkout-name" ref={nameRef} autoComplete="name" placeholder="نام کامل را وارد کنید" required
                value={name} onChange={(event) => updateDraft({ name: event.target.value })}
                aria-invalid={submitted && nameError !== ""}
                aria-describedby={submitted && nameError ? "checkout-name-error" : undefined}
            />
            {submitted && nameError && <p className="checkout-error" id="checkout-name-error">{nameError}</p>}
            <label htmlFor="checkout-mobile">شماره موبایل <span className="checkout-required" aria-hidden="true">*</span></label>
            <input
                id="checkout-mobile" type="tel" ref={mobileRef} autoComplete="tel-national" dir="ltr" placeholder="09xxxxxxxxx" required
                value={mobile} onChange={(event) => updateDraft({ mobile: event.target.value })}
                aria-invalid={submitted && mobileError !== ""}
                aria-describedby={submitted && mobileError ? "checkout-mobile-error" : undefined}
            />
            {submitted && mobileError && <p className="checkout-error" id="checkout-mobile-error">{mobileError}</p>}
            <label htmlFor="checkout-address">نشانی <span className="checkout-required" aria-hidden="true">*</span></label>
            <textarea
                id="checkout-address" ref={addressRef} autoComplete="street-address" rows={3} placeholder="شهر، خیابان، کوچه و پلاک" required
                value={address} onChange={(event) => updateDraft({ address: event.target.value })}
                aria-invalid={submitted && addressError !== ""}
                aria-describedby={submitted && addressError ? "checkout-address-error" : undefined}
            />
            {submitted && addressError && <p className="checkout-error" id="checkout-address-error">{addressError}</p>}
            <label htmlFor="checkout-code">کد تخفیف (اختیاری)</label>
            <div className="checkout-code">
                <input
                    id="checkout-code" ref={codeRef} dir="ltr" autoComplete="off"
                    value={code} readOnly={amount > 0} aria-invalid={Boolean(error)}
                    aria-describedby="checkout-feedback"
                    onChange={(event) => {
                        updateDraft({ code: event.target.value, checked: false })
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Enter") {
                            event.preventDefault()
                            if (code.trim()) updateDraft({ checked: true })
                        }
                    }}
                />
                <button
                    className="button button--secondary button--route" type="button"
                    disabled={!code.trim()}
                    onClick={() => {
                        if (checked) {
                            updateDraft({ code: "", checked: false })
                            codeRef.current?.focus()
                        } else {
                            updateDraft({ checked: true })
                        }
                    }}
                >
                    {checked ? "حذف کد" : "اعمال کد"}
                </button>
            </div>
            <p id="checkout-feedback" role="status" className={error ? "checkout-error" : undefined}>
                {error || (amount > 0 ? "کد تخفیف اعمال شد." : "")}
            </p>
            <div className="checkout-summary" aria-live="polite">
                <p>جمع کالاها <span>{price(subtotal)}</span></p>
                {amount > 0 && (
                    <p>تخفیف خرید اول <span>{price(amount)}</span></p>
                )}
                <p>هزینه ارسال <span>{delivery === 0 ? "رایگان" : price(delivery)}</span></p>
                <strong>مبلغ قابل پرداخت <span>{price(total)}</span></strong>
            </div>
            {orderError && <p className="checkout-error" role="alert">{orderError}</p>}
            <button className="button button--primary button--route" type="submit">ارسال سفارش</button>
        </form>
    )
}
