import { useState, useEffect } from 'react'
import countryService from './services/countries'
import Country from './components/Country'
import CountryList from './components/CountryList'

const App = () => {
  const [countries, setCountries] = useState(null)
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    countryService
      .getAll()
      .then(allCountries => {
        setCountries(allCountries)
      })
  }, [])

  const handleSearchChange = (event) => {
    setSearch(event.target.value)
    setSelected(null)
  }

  if (!countries) {
    return null
  }

  const countriesToShow = countries.filter(country =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  )

  const showResults = () => {
    if (selected) {
      return <Country country={selected} />
    }
    if (search === '') {
      return null
    }
    if (countriesToShow.length > 10) {
      return <p>Too many matches, specify another filter</p>
    }
    if (countriesToShow.length === 1) {
      return <Country country={countriesToShow[0]} />
    }
    return <CountryList countries={countriesToShow} onShow={setSelected} />
  }

  return (
    <div>
      <div>
        find countries <input value={search} onChange={handleSearchChange} />
      </div>
      {showResults()}
    </div>
  )
}

export default App
