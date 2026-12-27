import { create } from "zustand"

// Keep personal details in this tab's memory only.
export const useCheckoutDraft = create(() => ({
    name: "",
    mobile: "",
    address: "",
    code: "",
    checked: false
}))
