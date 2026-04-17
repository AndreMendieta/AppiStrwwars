import "./style.css"
import { useState, useEffect } from "react"


interface Film {
  uid: string
  title: string
  director: string
  release_date: string
}

function Home() {
  const [films, setFilms] = useState<Film[]>([])
  const [busqueda, setBusqueda] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://www.swapi.tech/api/films")
        const data = await res.json()

        const peliculas: Film[] = data.result.map((item: any) => ({
          uid: item.uid,
          title: item.properties.title,
          director: item.properties.director,
          release_date: item.properties.release_date,
        }))

        setFilms(peliculas)
      } catch (error) {
        console.error("Error cargando películas:", error)
      }
    }

    fetchData()
  }, [])

  const filmsFiltrados = films.filter((film) =>
    busqueda.length < 3
      ? true
      : film.title.toLowerCase().includes(busqueda.toLowerCase()) ||
        film.director.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <>
      <div className="contenedor">
        <h2>Películas de Star Wars</h2>

        <input
          type="text"
          placeholder="Buscar por título o director..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />

        <table className="tabla">
          <thead>
            <tr>
              <th>#</th>
              <th>Título</th>
              <th>Director</th>
              <th>Fecha de estreno</th>
            </tr>
          </thead>
          <tbody>
            {filmsFiltrados.map((film, index) => (
              <tr
                key={film.uid}
                className={
                  busqueda.length >= 3 &&
                  (film.title.toLowerCase().includes(busqueda.toLowerCase()) ||
                    film.director.toLowerCase().includes(busqueda.toLowerCase()))
                    ? "resaltado"
                    : ""
                }
              >
                <td>{index + 1}</td>
                <td>{film.title}</td>
                <td>{film.director}</td>
                <td>{film.release_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Home