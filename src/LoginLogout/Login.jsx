import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import InputComponent from './InputComponent'

const Login = () => {

  const [formData,setFormData] = useState({email:'',password : ''})
  const navigate = useNavigate()

  function handleSubmit(e){

    e.preventDefault()

    const users = JSON.parse(localStorage.getItem('users'))

    const ifExists = users?.find((user) => user.email === formData.email && user.password === formData.password)

    console.log('isExits',ifExists)
    if(ifExists){
        navigate('/welcome')
        return
    }

    alert('Invalid Credentails')


  }
  
  function handleChange(e){

    setFormData((prev)=>{
        return {
            ...prev,
            [e.target.name] : e.target.value
        }
    })
  }
  return (
    <>
     <div>Login</div>
     <div>
        <form onSubmit={handleSubmit}>

            <InputComponent label='Email' name='email' value={formData.email} handleChange={handleChange}/>
            <InputComponent label='Password' name='password' value={formData.password} handleChange={handleChange}/>
            <button type='submit'>Login</button>
        </form>
     </div>
    </>
   
  )
}

export default Login