import { Calendar, Droplets, Wind } from 'lucide-react'
import type { ForecastData } from '../services/weather'

interface ForecastCardProps {
  data: ForecastData
}

// 获取日期文本
function getDayText(dateStr: string): string {
  const date = new Date(dateStr)
  const today = new Date()
  const tomorrow = new Date(today)
  tomorrow.setDate(tomorrow.getDate() + 1)

  if (date.toDateString() === today.toDateString()) {
    return '今天'
  } else if (date.toDateString() === tomorrow.toDateString()) {
    return '明天'
  }
  return `${date.getMonth() + 1}/${date.getDate()}`
}

type ForecastItem = ForecastData['list'][number]

// 按天分组预报数据
function groupByDay(list: ForecastItem[]) {
  const groups: Record<string, ForecastItem[]> = {}

  list.forEach((item: ForecastItem) => {
    const date = item.dt_txt.split(' ')[0]
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(item)
  })

  return Object.entries(groups).slice(0, 5) // 只取前5天
}

// 获取每天的最高温和最低温
function getDayTemps(dayData: ForecastItem[]) {
  const temps = dayData.map((item: ForecastItem) => item.main.temp)
  return {
    max: Math.max(...temps),
    min: Math.min(...temps),
  }
}

// 获取白天（12:00）的天气代表
function getDayWeather(dayData: ForecastItem[]) {
  const noonData = dayData.find((item: ForecastItem) => item.dt_txt.includes('12:00'))
  return noonData || dayData[Math.floor(dayData.length / 2)]
}

export function ForecastCard({ data }: ForecastCardProps) {
  const days = groupByDay(data.list)

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 w-full max-w-md mt-4">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="text-blue-500" size={20} />
        <h3 className="text-lg font-bold text-gray-800">未来天气预报</h3>
      </div>

      <div className="space-y-3">
        {days.map(([date, dayData]) => {
          const temps = getDayTemps(dayData)
          const weather = getDayWeather(dayData)
          const dayText = getDayText(date)
          const weatherIcon = weather.weather[0]

          return (
            <div
              key={date}
              className="flex items-center justify-between p-3 bg-blue-50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-600 w-12">
                  {dayText}
                </span>
                <img
                  src={`https://openweathermap.org/img/wn/${weatherIcon.icon}.png`}
                  alt={weatherIcon.description}
                  className="w-10 h-10"
                />
                <span className="text-sm text-gray-600 capitalize">
                  {weatherIcon.description}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-blue-600">
                  <Droplets size={14} />
                  <span className="text-sm">{weather.main.humidity}%</span>
                </div>
                <div className="flex items-center gap-1 text-blue-600">
                  <Wind size={14} />
                  <span className="text-sm">{weather.wind.speed}m/s</span>
                </div>
                <div className="text-right min-w-[80px]">
                  <span className="text-sm font-semibold text-gray-800">
                    {Math.round(temps.max)}°
                  </span>
                  <span className="text-gray-400 mx-1">/</span>
                  <span className="text-sm text-gray-500">
                    {Math.round(temps.min)}°
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
