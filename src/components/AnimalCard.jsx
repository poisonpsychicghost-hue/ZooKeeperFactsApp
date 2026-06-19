function AnimalCard( {animal} ) {
  console.log(animal)
  return (
        <article className="animal-card">

          <div className="top-card">

            <div className="top-card-name">
              <h1 className="animal-title">Name: {animal.name}</h1>
              <p>Scientific Name: {animal.scientificName}</p>
            </div>

            <div className="top-card-location">
              <p>Locations Active: </p>
              <ul>
                {animal.locations.map((location) => (
                  <li key={location}>{location}</li>
                ))}
              </ul>
              <p>Habitat: {animal.habitat}</p>
            </div>
          </div>   

          <div className="mid-card">

            <div className="mid-card-details">
              <p>Diet: {animal.diet}</p>
              <p>Lifestyle: {animal.lifestyle}</p>
              <p>Group Behavior: {animal.groupBehavior}</p>
            </div>

            <div className="mid-card-stats">
              <p>Lifespan: {animal.lifespan}</p>
              <p>Top Speed: {animal.topSpeed}</p>
              <p>Avg. Weight: {animal.weight}</p>
              <p>Avg. Height: {animal.height}</p>
            </div>
          </div>

          <div className="bottom-card">
            <div className="bottom-card-facts">
            <p>Fun Fact: {animal.fact}</p>
            <p>Biggest Threat to Species: {animal.threat}</p>
            </div>
          </div> 

        
      </article>  

  )
}


export default AnimalCard
