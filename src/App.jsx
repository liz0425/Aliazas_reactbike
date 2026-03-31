import { useState } from 'react'
import Navbar from './assets/Navbar'
import Hero from './assets/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Hero />

    </>
  )
}

export default App
