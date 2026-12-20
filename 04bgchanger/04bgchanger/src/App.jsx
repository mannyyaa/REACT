import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <>
     <div
        className="w-full h-screen duration-200"
        style={{ backgroundColor: color }}
      >
        <div className="fixed flex justify-center bottom-12 inset-x-0">
          <div className="flex flex-wrap justify-center gap-4 bg-gray-800 p-4 rounded-lg">

            <button className="bg-red-500 text-white px-4 py-2 rounded"
              onClick={() => setColor("red")}>Red</button>

            <button className="bg-green-500 text-white px-4 py-2 rounded"
              onClick={() => setColor("green")}>Green</button>

            <button className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={() => setColor("blue")}>Blue</button>

            <button className="bg-yellow-500 text-white px-4 py-2 rounded"
              onClick={() => setColor("yellow")}>Yellow</button>

            <button className="bg-purple-500 text-white px-4 py-2 rounded"
              onClick={() => setColor("purple")}>Purple</button>

          </div>
        </div>
      </div>
    </>
  )
}

export default App

//onclick needs function ref so setcolor("red") is a function call 
// so we wrap it in an arrow function so that it is called only when the button is clicked.
//if we just wrote setColor("red") then it would be called immediately when the component is rendered and not on click.

//()=>{} is callback. it is calling fun inside another fun, so onclick ka satisfy hogya