import MoonIcon from "./icons/MoonIcon"
import SunIcon from "./icons/SunIcon"
import { useThemeStore } from "../hooks/useThemeStore"

export default function ThemeToggle() {
    const theme = useThemeStore((state) => state.theme)
    const toggle = useThemeStore((state) => state.toggle)
    const label = theme === "light" ? "فعال کردن حالت تیره" : "فعال کردن حالت روشن"
    const ThemeIcon = theme === "light" ? SunIcon : MoonIcon

    return (
        <button
            className="cart-button theme-toggle"
            type="button"
            onClick={toggle}
            aria-label={label}
            title={label}
        >
            <ThemeIcon size={20} />
        </button>
    )
}