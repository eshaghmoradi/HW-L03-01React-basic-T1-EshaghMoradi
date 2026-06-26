import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import React from 'react'
import ProductPages from './pages/ProductPages.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ProductPages/>
    </>
  )
}

export default App
