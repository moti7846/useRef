import React, { useRef } from 'react'

export default function TextBox() {
    const refBOx = useRef(null)
    return (
        <>
            <input onChange={(e) => refBOx.current = e.target.value} type="text" placeholder='Enter your text' />
            <button onClick={() => alert(refBOx.current)}>Show Value</button>
        </>
    )
}
