import { useRef, useState } from 'react'

export default function Counter() {
    const [counter, setCounter] = useState(0)
    const Previous : PreviousType = useRef(null)

  return (
    <div>
        <h1>Current: {counter} (Previous: {Previous.current})</h1>
        <button onClick={() => {setCounter((prev) => prev + 1); Previous.current = counter}}>+1</button>
        <button onClick={() => {setCounter((prev) => prev - 1); Previous.current = counter}}> -1</button>
    </div>
  )
}


type PreviousType = {
    current: number | null
}