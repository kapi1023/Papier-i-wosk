// Wspólne dla kreatorów: link do czcionek w pobranych plikach i zapis pliku na dysk.
export const FONTY = '<link href="https://fonts.googleapis.com/css2?family=Gloock&family=Karla:wght@400;500;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,700;1,400&family=Great+Vibes&family=Parisienne&family=Jost:wght@300;400;600&family=Playfair+Display:wght@900&family=Abril+Fatface&family=Old+Standard+TT:wght@400;700&family=UnifrakturMaguntia&family=Bodoni+Moda:wght@800&family=Alfa+Slab+One&family=Bebas+Neue&family=Oswald:wght@600&family=Yeseva+One&family=Lobster&family=Pacifico&family=Amatic+SC:wght@700&family=Caveat:wght@700&family=Merriweather:wght@400;700&display=swap" rel="stylesheet">'

export function pobierz(filename, data, typ) {
  const a = document.createElement('a')
  a.href = URL.createObjectURL(new Blob([data], { type: typ })); a.download = filename
  document.body.append(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
