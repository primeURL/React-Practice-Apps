import React, { useState } from 'react'

const InputValidator = () => {

  const [input,setInput] = useState("") 
  
  function handleChange(e){
    const value = e.target.value

    if(value.length > 3 && value.length <= 6){
        const arr = value.split("")
        const firstSet = `(${arr[0]}${arr[1]}${arr[2]})`
        const finalNumber = `${firstSet} ${arr[3]}`
        setInput(finalNumber)
    }else{
        setInput(value)
    }
  }
  return (
    <div>
        <input type='text' value={input} onChange={handleChange}/>
    </div>
  )
}

export default InputValidator