import { useState } from 'react'
import './App.css'

function App() {
const [count, setCount]= useState(0)
const increseNumber = () =>{
  setCount(count +1)
}
const decreseNumber = () =>{
  if (count>0) {
    setCount(count -1) 
  }
}
  return (
    <>
      
      <button className='fbutton' onClick={decreseNumber}>Click or decrese</button>
        {count}
      <button className='sbutton' onClick={increseNumber}>Click or increse</button>
    </>
  )
}

export default App
