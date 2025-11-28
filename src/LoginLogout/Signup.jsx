import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputComponent from './InputComponent'

const Signup = () => {

  const [formData,setFromData] = useState({
    name : '', email : '', password: ''
  })  

  const navigate = useNavigate()

  function handleSubmit(e){

     e.preventDefault()
    if(!formData.name || !formData.email || !formData.password){
        alert("ALL FILEDS Are Required")
        return
    }

    const users = JSON.parse(localStorage.getItem('users')) || []

    const existingUser = users?.find((user) => user.email === formData.email)

    if(existingUser){
        alert('User Alreay Exist, Please Login')
        return 
    }

    users.push(formData)

    localStorage.setItem('users',JSON.stringify(users))

    alert('SingUp Successfully, Redirecting to Login')
    navigate('/login')
    console.log('formData',formData)
  }
  function handleChange(e){
    setFromData((prev)=>{
       return{
        ...prev,
        [e.target.name] : e.target.value
       } 
    })

  }
  return (
    <div>

        <form onSubmit={handleSubmit}>

            <InputComponent label='Name' name='name' value={formData.name} handleChange={handleChange}/>
            <InputComponent label='Email' name='email' value={formData.email} handleChange={handleChange}/>
            <InputComponent label='Password' name='password' value={formData.password} handleChange={handleChange}/>
            <button type='submit'>SignUP</button>
        </form>
    </div>

  )
}

export default Signup