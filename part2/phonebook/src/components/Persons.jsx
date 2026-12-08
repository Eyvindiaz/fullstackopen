const Person = (props) => {
  return (
    <p>
      {props.person.name} {props.person.number}{' '}
      <button onClick={() => props.onDelete(props.person.id)}>delete</button>
    </p>
  )
}

const Persons = (props) => {
  return (
    <div>
      {props.persons.map(person =>
        <Person key={person.id} person={person} onDelete={props.onDelete} />
      )}
    </div>
  )
}

export default Persons
