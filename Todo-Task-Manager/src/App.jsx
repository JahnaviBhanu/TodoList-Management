import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import  Counter from "./components/Counter";

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <h1> Todo Management App</h1>
    <Counter count={count}/>
    <button onClick={()=>setCount(count+1)}>Add Task</button>
   </div>
  );
}

export default App
