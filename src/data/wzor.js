// Znak wodny „WZÓR” na każdym wydruku: strony (Ctrl+P) i plików gazetki.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="240"><text x="180" y="130" transform="rotate(-30 180 120)" text-anchor="middle" font-family="Georgia,serif" font-size="56" font-weight="700" fill="rgba(132,42,59,.2)">WZÓR</text><text x="180" y="162" transform="rotate(-30 180 120)" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" fill="rgba(132,42,59,.3)">Papier i Wosk · wydruk poglądowy</text></svg>`

const tlo = `background:url("data:image/svg+xml,${encodeURIComponent(svg)}") repeat;-webkit-print-color-adjust:exact;print-color-adjust:exact;pointer-events:none;z-index:2147483647;content:""`

// Do pliku gazetki: nakładka na każdą stronę (widoczna też na ekranie, nie tylko w druku)
export const wzorNa = sel => `${sel}::after{position:absolute;inset:0;${tlo}}`
export const WZOR_STRONA = wzorNa('.strona')

// Do witryny: nakładka tylko w druku, powtarza się na każdej kartce
export const WZOR_DRUK = `@media print{body::after{position:fixed;inset:0;${tlo}}}`

const st = document.createElement('style')
st.textContent = WZOR_DRUK
document.head.append(st)
