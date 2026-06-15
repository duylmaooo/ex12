import { useState } from "react"
import "bootstrap/dist/css/bootstrap.min.css";

function Bai2() {
    const [text, setText] = useState("");
  return (
    <>
     <input type="text" placeholder="input..." onChange={(e) => setText(e.target.value)}></input>
     <h1>Input text: {text}</h1> 
    </>
  )
}

export default Bai2
