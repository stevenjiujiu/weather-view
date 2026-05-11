import { useState, useCallback, useEffect } from 'react'
import { getFavorites, addFavorite, removeFavorite, isFavorite } from '../utils'

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([])

  useEffect(() => {
    setFavorites(getFavorites())
  }, [])

  const add = useCallback((city: string) => {
    const success = addFavorite(city)
    if (success) {
      setFavorites(getFavorites())
    }
    return success
  }, [])

  const remove = useCallback((city: string) => {
    const success = removeFavorite(city)
    if (success) {
      setFavorites(getFavorites())
    }
    return success
  }, [])

  const check = useCallback((city: string) => {
    return isFavorite(city)
  }, [])

  return { favorites, add, remove, check, refresh: () => setFavorites(getFavorites()) }
}
