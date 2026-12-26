import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { Toaster } from "react-hot-toast"
import App from "./App.tsx"

const root = document.getElementById("root")

if (root) {
    createRoot(root).render(
        <StrictMode>
            <App />
            <Toaster
                toastOptions={{
                    style: {
                        direction: "rtl",
                        background: "var(--color-surface)",
                        color: "var(--color-text)"
                    }
                }}
            />
        </StrictMode>
    )
}
