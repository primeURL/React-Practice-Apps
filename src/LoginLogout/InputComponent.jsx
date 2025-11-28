import React from 'react'

const InputComponent = ({label,name,value,handleChange}) => {
  return (
    <>
        <label>
            {label}:
            <input name={name} value={value} onChange={handleChange}/>
        </label>
    </>
  )
}

export default InputComponent