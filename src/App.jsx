import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import Ramas from './components/Ramas/Ramas'
import Proyectos from './components/Proyectos/Proyectos'
import './index.css'


function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ramas />
        <Proyectos/>
      </main>
    </>
  )
}

export default App