import { useState } from 'react' //useState is a hook that allows us to add state to our functional components
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(15) //here counter is the state variable and setCounter is the function that updates the state variable. useState(15) initializes the counter variable to 15

  function addValue() {
    setCounter(counter + 1) //this is how we update the state variable. not counter+=1 because that would not trigger a re-render of the component. we have to use the setCounter function to update the state variable which will trigger a re-render of the component and reflect the updated value of counter in the UI
    // counter+=1
    console.log(counter)
  }

  function subtractValue() {
    setCounter(counter - 1)
  }

  return (
    <>
    
     <h1>My App</h1>
     <h2>counter value: {counter}</h2> //{counter} injects the value of counter variable into the JSX
     <button onClick={addValue}>add value</button> //didnt pass the function as addValue() because that would call the function immediately and not on click so reference the function without () so that it is called only when the button is clicked
     <br/>
     <button onClick={subtractValue}>subtract value</button>
    </>
  )
}

export default App
