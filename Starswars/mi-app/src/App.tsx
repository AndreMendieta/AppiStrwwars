import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom"
import "./App.css"

import Favoritos from "./Favoritos"
import Home from "./Home"
import Informativa from "./Informativa"
import Original from "./Original"
import Usuario from "./Usuario"
import Pelicula from "./Peliculas" // 👈 nuevo componente

function App() {
  return (
    <Router>
      <nav className="c-menu">
        <Link to="/informativa">Informativa</Link>
        <Link to="/favoritos">Favoritos</Link>
        <Link to="/home">Home</Link>
        <Link to="/original">Original</Link>
        <Link to="/usuario">Usuario</Link>
      </nav>

      <Routes>
        {/* Ruta inicial */}
        <Route path="/" element={<Home />} />

        {/* Rutas principales */}
        <Route path="/informativa" element={<Informativa />} />
        <Route path="/favoritos" element={<Favoritos />} />
        <Route path="/home" element={<Home />} />
        <Route path="/original" element={<Original />} />
        <Route path="/usuario" element={<Usuario />} />

        {/* 👇 NUEVA ruta dinámica de películas */}
        <Route path="/pelicula/:id" element={<Pelicula />} />
      </Routes>
    </Router>
  )
}

export default App