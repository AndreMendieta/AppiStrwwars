import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

interface FilmDetail {
  title: string
  director: string
  producer: string
  release_date: string
  opening_crawl: string
}

function Pelicula() {
  const { id } = useParams<{ id: string }>()
  const [film, setFilm] = useState<FilmDetail | null>(null)

  useEffect(() => {
    const fetchFilm = async () => {
      try {
        const res = await fetch(`https://www.swapi.tech/api/films/${id}`)
        const data = await res.json()

        const pelicula: FilmDetail = {
          title: data.result.properties.title,
          director: data.result.properties.director,
          producer: data.result.properties.producer,
          release_date: data.result.properties.release_date,
          opening_crawl: data.result.properties.opening_crawl,
        }

        setFilm(pelicula)
      } catch (error) {
        console.error("Error cargando película:", error)
      }
    }

    if (id) fetchFilm()
  }, [id])

  if (!film) return <p>Cargando película...</p>

  return (
    <div>
      <h1>{film.title}</h1>
      <p><strong>Director:</strong> {film.director}</p>
      <p><strong>Productor:</strong> {film.producer}</p>
      <p><strong>Fecha:</strong> {film.release_date}</p>
      <p><strong>Descripción:</strong></p>
      <p>{film.opening_crawl}</p>
    </div>
  )
}

export default Pelicula