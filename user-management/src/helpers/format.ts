// Very large numbers are shortened (1.25B, 5E30) so they can never break the layout
export const formatNumber = (value: number) => {
    const number = Number(value)
    if (number >= 1e15) return number.toLocaleString("en-US", { notation: "scientific", maximumFractionDigits: 2 })
    if (number >= 1e9) return number.toLocaleString("en-US", { notation: "compact", maximumFractionDigits: 2 })
    return number.toLocaleString("en-US")
}
