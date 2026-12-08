import Weather from './Weather'

const Country = ({ country }) => {
  const capital = country.capital ? country.capital.join(', ') : 'none'
  const languages = country.languages ? Object.values(country.languages) : []

  return (
    <div>
      <h1>{country.name.common}</h1>
      <div>capital {capital}</div>
      <div>area {country.area}</div>
      <h3>languages:</h3>
      <ul>
        {languages.map(language => <li key={language}>{language}</li>)}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt} width="150" />
      {country.capital && (
        <Weather
          capital={country.capital[0]}
          latlng={country.capitalInfo && country.capitalInfo.latlng}
        />
      )}
    </div>
  )
}

export default Country
