import axios from 'axios'

const baseUrl = 'https://api.openweathermap.org/data/2.5/weather'
const apiKey = import.meta.env.VITE_WEATHER_KEY

const hasKey = () => Boolean(apiKey)

const getWeather = (capital, latlng) => {
  const params = { units: 'metric', appid: apiKey }

  if (latlng) {
    params.lat = latlng[0]
    params.lon = latlng[1]
  } else {
    params.q = capital
  }

  const request = axios.get(baseUrl, { params })
  return request.then(response => response.data)
}

export default { hasKey, getWeather }
