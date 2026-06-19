import { useEffect, useState } from 'react';
import  AnimalCard  from './AnimalCard';


function AnimalList({ query }) {

  const [animals, setAnimals] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAnimals() {
      try {
        setLoading(true)
        setError(null)

        const response = await fetch(
          `https://api.api-ninjas.com/v1/animals?name=${encodeURIComponent(query)}`,
          {
            method: 'GET',
            headers: {
              'X-Api-Key': import.meta.env.VITE_API_NINJAS_KEY
            }
          }
        )
        console.log(response)
        if (!response.ok) {
          throw new Error(`Request failed ${response.status}`)
        }
        const data = await response.json()

        const mappedAnimals = data.map((animal) => ({
          id: animal.name,
          name: animal.name || animal.characteristics?.common_name || 'Unknown Animal',
          scientificName: animal.taxonomy?.scientific_name || 'Unknown Scientific Name',
          locations: animal.locations || ['No Locations Found'],
          habitat: animal.characteristics?.habitat || 'No Habitat Data',
          groupBehavior: animal.characteristics?.group_behavior || 'No Group Behaviors Found',
          lifestyle: animal.characteristics?.lifestyle || 'No Lifestyle Found',
          diet: animal.characteristics?.diet || 'No Diet Found',
          topSpeed: animal.characteristics?.top_speed || "No Speed Found",
          lifespan: animal.characteristics?.lifespan || 'No Lifespan Found',
          weight: animal.characteristics?.weight || 'No Avg. Weight Found',
          height: animal.characteristics?.height || 'No Avg. Height Found',
          fact: animal.characteristics?.slogan || animal.characteristics?.most_distinctive_feature || 'No Fun Facts Found',
          threat: animal.characteristics?.biggest_threat || 'No Threats Found'
        }))

        setAnimals(mappedAnimals)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (!query) {
      setAnimals(null)
      setError(null)
      setLoading(false)
      return
    }

    fetchAnimals()
  }, [query])

  if (loading) {
    return <p>Loading animals...</p>
  } 
  if (error) {
    return <p>Error {error}</p>
  }
  if (animals !== null && animals.length === 0) {
    return <p>No animals found for {query}</p>
  }
  if (animals === null) {
    return <p>Search for an animal to begin</p>
  }

  return (

    <section className="animal-list">
        {animals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
        ))}
    </section>
  )
}


export default AnimalList
