import { useRef, useState } from 'react'

// export default function InputBox() {
//     const [inputText , setInputText] = useState("")
//   return (
//     <>
//     <p>{inputText}</p>
//     <input onChange={(e) => setInputText(e.target.value)} type="text" />
//     <button onClick={() => setInputText("")}>clear</button>
//     </>
//   )
// }

export default function InputBox() {
    const inputText = useRef("moti")
  return (
    <>
    <p>{inputText.current}</p>
    <input value={inputText.current} onChange={(e) => {inputText.current = (e.target.value)}} type="text" />
    <button onClick={() => inputText.current.value = ""}>clear</button>
    </>
  )
}
