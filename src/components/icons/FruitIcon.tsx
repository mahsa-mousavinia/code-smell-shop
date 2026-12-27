import { useId } from "react"
import type { IconProps } from "./IconProps"

export default function FruitIcon({ size = 18, className }: IconProps) {
    const shadowId = useId()
    return (
        <svg
            className={className}
            viewBox="0 0 800 800"
            width={size}
            height={size}
            aria-hidden="true"
        >
            <defs>
                <filter id={shadowId} x="179.7" y="110.03" width="451.2" height="577.44" filterUnits="userSpaceOnUse">
                    <feOffset dx="4.98" dy="4.98"/>
                    <feGaussianBlur result="c" stdDeviation="4.98"/>
                    <feFlood floodColor="#000" floodOpacity=".2"/>
                    <feComposite in2="c" operator="in"/>
                    <feComposite in="SourceGraphic"/>
                </filter>
            </defs>
            <circle cx="400" cy="400" r="364.74" fill="#f78d0f"/>
            <g filter={"url(#" + shadowId + ")"}>
                <g>
                    <path d="M603.28,456.47c0,112.26-91.01,203.28-203.28,203.28s-203.28-91.02-203.28-203.28,91.01-203.29,203.28-203.29,203.28,91.02,203.28,203.29Z" fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14"/>
                    <path d="M232.62,456.47c0-92.44,74.94-167.38,167.39-167.38" fill="none" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14"/>
                </g>
                <g>
                    <path d="M409.16,221.09s13.18-102.25,120.88-93.55c0,0-15.49,108.77-120.88,93.55Z" fill="#a8d626" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14"/>
                    <path d="M390.84,221.09s-13.18-102.25-120.88-93.55c0,0,15.49,108.77,120.88,93.55Z" fill="#a8d626" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="14"/>
                </g>
            </g>
        </svg>
    )
}
