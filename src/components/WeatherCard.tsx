import { Thermometer, Droplets, Wind, Gauge, Heart } from 'lucide-react'
import type { WeatherData } from '../services/weather'

interface WeatherCardProps {
  data: WeatherData
  isFavorite?: boolean
  onToggleFavorite?: () => void
}

export function WeatherCard({ data, isFavorite = false, onToggleFavorite }: WeatherCardProps) {
  const weather = data.weather[0]

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full max-w-md">
      <div className="flex items-start justify-between mb-6">
        <div className="text-center flex-1">
          <h2 className="text-2xl font-bold text-gray-800">
            {data.name}, {data.sys.country}
          </h2>
          <p className="text-gray-500 capitalize mt-1">{weather.description}</p>
        </div>
        {onToggleFavorite && (
          <button
            onClick={onToggleFavorite}
            className={`p-2 rounded-full transition-colors ${
              isFavorite
                ? 'text-red-500 hover:bg-red-50'
                : 'text-gray-400 hover:text-red-500 hover:bg-gray-100'
            }`}
            title={isFavorite ? '取消收藏' : '收藏该城市'}
          >
            <Heart size={24} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      <div className="flex items-center justify-center mb-6">
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@4x.png`}
          alt={weather.description}
          className="w-24 h-24"
        />
        <div className="text-6xl font-bold text-gray-800">
          {Math.round(data.main.temp)}°
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
          <Thermometer className="text-blue-500" size={20} />
          <div>
            <p className="text-xs text-gray-500">体感温度</p>
            <p className="font-semibold text-gray-700">{Math.round(data.main.feels_like)}°C</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
          <Droplets className="text-blue-500" size={20} />
          <div>
            <p className="text-xs text-gray-500">湿度</p>
            <p className="font-semibold text-gray-700">{data.main.humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
          <Wind className="text-blue-500" size={20} />
          <div>
            <p className="text-xs text-gray-500">风速</p>
            <p className="font-semibold text-gray-700">{data.wind.speed} m/s</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-blue-50 p-3 rounded-lg">
          <Gauge className="text-blue-500" size={20} />
          <div>
            <p className="text-xs text-gray-500">气压</p>
            <p className="font-semibold text-gray-700">{data.main.pressure} hPa</p>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">最低: {Math.round(data.main.temp_min)}°C</span>
          <span className="text-gray-500">最高: {Math.round(data.main.temp_max)}°C</span>
        </div>
      </div>
    </div>
  )
}
