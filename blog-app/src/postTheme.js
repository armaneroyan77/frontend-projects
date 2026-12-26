const themes = [
  { tile: 'bg-lime', scene: 'text-violet' },
  { tile: 'bg-tangerine', scene: 'text-pink' },
  { tile: 'bg-violet', scene: 'text-lime' },
  { tile: 'bg-pink', scene: 'text-tangerine' },
  { tile: 'bg-sky', scene: 'text-lime' },
]

// The same id always gives the same colors, on the home page and on the post page
export const getPostTheme = (id) => {
  const sum = [...String(id)].reduce((total, char) => total + char.charCodeAt(0), 0)
  return themes[sum % themes.length]
}
