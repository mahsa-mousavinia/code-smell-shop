import CloseIcon from "./icons/CloseIcon"
import { useEffect, useState } from "react"

export type CountdownControls = {
    open: boolean
    onToggle: () => void
}

const durationMs = 120_000
const deadlineKey = "code-smell-sale-deadline"
let fallbackDeadline: number | undefined

function getSaleDeadline(): number {
    const newDeadline = Date.now() + durationMs
    try {
        const saved = Number(sessionStorage.getItem(deadlineKey))
        if (Number.isSafeInteger(saved) && saved > 0 && saved <= newDeadline) {
            return saved
        }
        sessionStorage.setItem(deadlineKey, String(newDeadline))
        return newDeadline
    } catch {
        // Keep the demo running across navigation when browser storage is disabled.
        fallbackDeadline ??= newDeadline
        return fallbackDeadline
    }
}

export default function SaleCountdown() {
    const [left, setLeft] = useState<number | null>(null)

    useEffect(function () {
        const deadline = getSaleDeadline()
        let timer: number | undefined

        function update() {
            window.clearTimeout(timer)
            const remaining = Math.max(0, deadline - Date.now())
            setLeft(Math.ceil(remaining / 1000))
            if (remaining > 0) {
                timer = window.setTimeout(update, remaining % 1000 || 1000)
            }
        }

        update()
        document.addEventListener("visibilitychange", update)
        return function () {
            window.clearTimeout(timer)
            document.removeEventListener("visibilitychange", update)
        }
    }, [])

    if (left === null) return null
    if (left === 0) {
        return <p className="section__subtitle" role="status">حراج شـــــــروع شـــد!</p>
    }

    const minutesLeft = Math.floor(left / 60)
    const secondsLeft = left % 60
    return (
        <p className="section__subtitle" role="timer">
            <span className="sale-countdown__label">زمــــان باقی‌مانده تا شــروع حـــــراج:</span>{" "}
            {minutesLeft.toLocaleString("fa-IR")}{" "}دقیقه و{" "}
            {secondsLeft.toLocaleString("fa-IR")}{" "}ثانیه دیگر
        </p>
    )
}

export function SaleCountdownPanel({ open, onToggle }: CountdownControls) {
    return (
        <section className="section sale-countdown" aria-labelledby="sale-countdown-title">
            <div className="container">
                <header className="section__header">
                    <h2 className="section__title" id="sale-countdown-title">
                        بــلک فــرایدی نزدیکــه!
                    </h2>
                    <button
                        className="button button--primary"
                        type="button"
                        aria-expanded={open}
                        aria-label={open ? "بستن شمارش معکوس حراج" : undefined}
                        onClick={onToggle}
                    >
                        {open ? (
                            <CloseIcon />
                        ) : (
                            "چقدر مونده؟"
                        )}
                    </button>
                </header>
                {open && <SaleCountdown />}
            </div>
        </section>
    )
}
