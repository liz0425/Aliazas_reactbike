import { useState } from 'react'
import Navbar from './assets/Navbar'
import Hero from './assets/Hero'
import About from './assets/About'
import Bikes from './assets/Bikes'
import Contact from './assets/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Bikes />
      <Contact />

    </>
  )
}

export default App
