import { useState, useEffect } from 'react'
import weatherService from '../services/weather'

const Weather = ({ capital, latlng }) => {
  const [result, setResult] = useState(null)

  const lat = latlng ? latlng[0] : null
  const lon = latlng ? latlng[1] : null

  useEffect(() => {
    if (!weatherService.hasKey()) {
      return
    }

    const coordinates = lat !== null ? [lat, lon] : null

    weatherService
      .getWeather(capital, coordinates)
      .then(data => {
        setResult({ capital, data })
      })
      .catch(() => {
        setResult({ capital, data: null })
      })
  }, [capital, lat, lon])

  const failed = !weatherService.hasKey() ||
    (result && result.capital === capital && result.data === null)

  if (failed) {
    return (
      <div>
        <h2>Weather in {capital}</h2>
        <p>Weather data could not be loaded</p>
      </div>
    )
  }

  if (!result || result.capital !== capital) {
    return null
  }

  const weather = result.data
  const icon = weather.weather[0].icon

  return (
    <div>
      <h2>Weather in {capital}</h2>
      <div>temperature {weather.main.temp} Celsius</div>
      <img
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt={weather.weather[0].description}
      />
      <div>wind {weather.wind.speed} m/s</div>
    </div>
  )
}

export default Weather
