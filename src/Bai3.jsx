import React, { useState } from 'react'

function Bai3(){
    const [component, setComponent] = useState(false);
  return (
    <>
     <button onClick={() => setComponent(!component)}>{component ? "show" : "hide"}</button>
     <h4>{!component && <h4>Toggle Me!</h4>}</h4>
    </>
  )
}

export default Bai3
