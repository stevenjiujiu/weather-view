import { X, MapPin } from 'lucide-react'

interface FavoritesListProps {
  favorites: string[]
  onSelect: (city: string) => void
  onRemove: (city: string) => void
  currentCity?: string | null
}

export function FavoritesList({ favorites, onSelect, onRemove, currentCity }: FavoritesListProps) {
  if (favorites.length === 0) {
    return null
  }

  return (
    <div className="w-full max-w-md mt-6">
      <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
        <span>收藏城市</span>
        <span className="text-sm font-normal text-white/70">({favorites.length})</span>
      </h3>
      <div className="flex flex-wrap gap-2">
        {favorites.map((city) => (
          <div
            key={city}
            className={`group flex items-center gap-1 px-3 py-2 rounded-lg transition-all ${
              currentCity === city
                ? 'bg-white text-blue-600'
                : 'bg-white/20 hover:bg-white/30 text-white'
            }`}
          >
            <button
              onClick={() => onSelect(city)}
              className="flex items-center gap-1 font-medium"
            >
              <MapPin size={14} />
              <span>{city}</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                onRemove(city)
              }}
              className="ml-1 p-1 rounded-full hover:bg-black/10 transition-colors"
              title="删除收藏"
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
