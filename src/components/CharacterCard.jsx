import { Link } from "react-router-dom"


export default function CharacterCard({character, children}){

  return (

    <div className="col">
      <div className="card">
        <img src={character.image} className="card-img-top" alt={character.name} />
        <div className="card-body">
          <h3>{character.name}</h3>
          <div>
            status:
            <strong>{character.status}</strong>
          </div>
          <div>
            specie:
            <strong>{character.species}</strong>
          </div>

          {children}
         
        </div>
      </div>
    </div>
  )
}