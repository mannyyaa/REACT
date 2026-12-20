import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Card from './components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className="bg-red-500 text-white p-4 rounded-lg">
        My App
      </h1>
      <Card username="John Doe" btntext="Read more" />
      <Card username="Jane Smith" btntext="Learn more" />
    </>
  )
}

export default App
