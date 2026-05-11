const FAVORITES_KEY = 'weather_favorites'

export function getFavorites(): string[] {
  try {
    const data = localStorage.getItem(FAVORITES_KEY)
    return data ? JSON.parse(data) : []
  } catch {
    return []
  }
}

export function addFavorite(city: string): boolean {
  try {
    const favorites = getFavorites()
    const normalizedCity = city.trim()
    if (!favorites.includes(normalizedCity)) {
      favorites.push(normalizedCity)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
      return true
    }
    return false
  } catch {
    return false
  }
}

export function removeFavorite(city: string): boolean {
  try {
    const favorites = getFavorites()
    const normalizedCity = city.trim()
    const index = favorites.indexOf(normalizedCity)
    if (index > -1) {
      favorites.splice(index, 1)
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
      return true
    }
    return false
  } catch {
    return false
  }
}

export function isFavorite(city: string): boolean {
  const favorites = getFavorites()
  return favorites.includes(city.trim())
}
