import { useState } from 'react'

const Practice = () => {
     const [count, setCount] = useState(0)
  return (
    <>
    <h1>Count: {count}</h1>
      <button onClick={() => {
        if (count < 20) {
          setCount(count + 1);
        }
        else{
          alert("You can not increment more than 20")
        }
      }}>Increment</button>
    <button 
  onClick={() => {
    if (count > 0) {
      setCount(count - 1);
    }
  }}
>
  Decrement
</button>
    </>
  )
}

export default Practice