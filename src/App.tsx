import { useState, useEffect, useCallback } from 'react'
import { Cloud, MapPin } from 'lucide-react'
import { SearchBar, WeatherCard, LoadingSpinner, ErrorMessage, FavoritesList, ForecastCard } from './components'
import { useGeolocation, useFavorites } from './hooks'
import {
  getCurrentWeatherByCity,
  getCurrentWeatherByCoords,
  getForecastByCity,
  getForecastByCoords,
  type WeatherData,
  type ForecastData,
  WeatherAPIError,
} from './services'

export default function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [forecast, setForecast] = useState<ForecastData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { coords, loading: geoLoading, error: geoError, getLocation } = useGeolocation()
  const { favorites, add, remove, check } = useFavorites()
  const [currentCity, setCurrentCity] = useState<string | null>(null)

  const handleSearchByCoords = useCallback(async () => {
    if (!coords) return
    setLoading(true)
    setError(null)
    setWeather(null)
    setForecast(null)

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeatherByCoords(coords),
        getForecastByCoords(coords),
      ])
      setWeather(weatherData)
      setForecast(forecastData)
    } catch (err) {
      if (err instanceof WeatherAPIError) {
        setError('无法获取该位置的天气信息')
      } else {
        setError('查询失败，请稍后重试')
      }
    } finally {
      setLoading(false)
    }
  }, [coords])

  useEffect(() => {
    if (coords) {
      handleSearchByCoords()
    }
  }, [coords, handleSearchByCoords])

  useEffect(() => {
    if (geoError) {
      setError(geoError)
    }
  }, [geoError])

  const handleSearch = async (city: string) => {
    setLoading(true)
    setError(null)
    setWeather(null)
    setForecast(null)
    setCurrentCity(city.trim())

    try {
      const [weatherData, forecastData] = await Promise.all([
        getCurrentWeatherByCity(city),
        getForecastByCity(city),
      ])
      setWeather(weatherData)
      setForecast(forecastData)
      setCurrentCity(weatherData.name)
    } catch (err) {
      if (err instanceof WeatherAPIError) {
        setError('找不到该城市，请检查城市名称是否正确')
      } else {
        setError('查询失败，请稍后重试')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleToggleFavorite = () => {
    if (!weather) return
    const cityName = weather.name
    if (check(cityName)) {
      remove(cityName)
    } else {
      add(cityName)
    }
  }

  const handleSelectFavorite = (city: string) => {
    handleSearch(city)
  }

  const handleRemoveFavorite = (city: string) => {
    remove(city)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Cloud className="text-white" size={40} />
            <h1 className="text-4xl font-bold text-white">天气查询</h1>
          </div>
          <p className="text-blue-100">输入城市名称，获取实时天气信息</p>
        </header>

        <div className="flex justify-center mb-8 gap-3">
          <SearchBar onSearch={handleSearch} loading={loading || geoLoading} />
          <button
            onClick={getLocation}
            disabled={loading || geoLoading}
            className="flex items-center gap-2 px-4 py-3 bg-white/20 hover:bg-white/30 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors backdrop-blur-sm"
            title="使用当前位置"
          >
            <MapPin size={20} />
            <span>定位</span>
          </button>
        </div>

        <div className="flex flex-col items-center">
          {(loading || geoLoading) && <LoadingSpinner />}
          {error && <ErrorMessage message={error} />}
          {weather && (
            <WeatherCard
              data={weather}
              isFavorite={check(weather.name)}
              onToggleFavorite={handleToggleFavorite}
            />
          )}
          {forecast && <ForecastCard data={forecast} />}
          <FavoritesList
            favorites={favorites}
            onSelect={handleSelectFavorite}
            onRemove={handleRemoveFavorite}
            currentCity={currentCity}
          />
        </div>

        {!loading && !geoLoading && !error && !weather && (
          <div className="text-center text-white/80 mt-12">
            <Cloud size={64} className="mx-auto mb-4 opacity-60" />
            <p className="text-lg">输入城市名称或点击定位按钮开始查询</p>
            {favorites.length > 0 && (
              <p className="text-sm mt-2 text-white/60">或从下方收藏列表中选择</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
