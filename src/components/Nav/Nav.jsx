import './Nav.css'

function Nav() {
  return (
    <header className="nav">
      <h1 className="nav-logo">
        Desarrollador <span>de</span> Software
      </h1>
      <nav className="nav-links">
        <a href="#sobre-mi">Sobre mí</a>
        <a href="#areas">Áreas de interés</a>
        <a href="#proyectos">Proyectos</a>
        <a href="#contactos" className="nav-contacto">Contactos</a>
      </nav>
    </header>
  )
}

export default Nav