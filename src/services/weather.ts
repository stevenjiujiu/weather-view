// Weather API service using OpenWeatherMap API
// File: src/services/weather.ts

import { cityNameMap } from '../data/cities'

const BASE_URL = 'https://api.openweathermap.org/data/2.5'
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY

export interface Coordinates {
  lat: number
  lon: number
}

export interface WeatherData {
  coord: Coordinates
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  wind: {
    speed: number
    deg: number
  }
  sys: {
    country: string
    sunrise: number
    sunset: number
  }
  name: string
  dt: number
}

export interface ForecastData {
  city: {
    name: string
    country: string
  }
  list: Array<{
    dt: number
    main: {
      temp: number
      feels_like: number
      temp_min: number
      temp_max: number
      pressure: number
      humidity: number
    }
    weather: Array<{
      id: number
      main: string
      description: string
      icon: string
    }>
    wind: {
      speed: number
      deg: number
    }
    dt_txt: string
  }>
}

class WeatherAPIError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'WeatherAPIError'
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Unknown error' }))
    throw new WeatherAPIError(errorData.message || `HTTP error! status: ${response.status}`)
  }
  return response.json()
}

export async function getCurrentWeatherByCity(city: string): Promise<WeatherData> {
  // 尝试用原始名称搜索
  let url = `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=zh_cn`
  let response = await fetch(url)

  // 如果失败且是中文城市，尝试用英文名称搜索
  if (!response.ok && cityNameMap[city.trim()]) {
    const englishName = cityNameMap[city.trim()]
    url = `${BASE_URL}/weather?q=${encodeURIComponent(englishName)}&appid=${API_KEY}&units=metric&lang=zh_cn`
    response = await fetch(url)
  }

  return handleResponse<WeatherData>(response)
}

export async function getCurrentWeatherByCoords(coords: Coordinates): Promise<WeatherData> {
  const url = `${BASE_URL}/weather?lat=${coords.lat}&lon=${coords.lon}&appid=${API_KEY}&units=metric&lang=zh_cn`
  const response = await fetch(url)
  return handleResponse<WeatherData>(response)
}

export async function getForecastByCity(city: string): Promise<ForecastData> {
  // 尝试用原始名称搜索
  let url = `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric&lang=zh_cn`
  let response = await fetch(url)

  // 如果失败且是中文城市，尝试用英文名称搜索
  if (!response.ok && cityNameMap[city.trim()]) {
    const englishName = cityNameMap[city.trim()]
    url = `${BASE_URL}/forecast?q=${encodeURIComponent(englishName)}&appid=${API_KEY}&units=metric&lang=zh_cn`
    response = await fetch(url)
  }

  return handleResponse<ForecastData>(response)
}

export async function getForecastByCoords(coords: Coordinates): Promise<ForecastData> {
  const url = `${BASE_URL}/forecast?lat=${coords.lat}&lon=${coords.lon}&appid=${API_KEY}&units=metric&lang=zh_cn`
  const response = await fetch(url)
  return handleResponse<ForecastData>(response)
}

export { WeatherAPIError }
