import React, { useState } from 'react'

const FormValidation = () => {
    const [formData,setFormData] = useState({
        firstName : '',
        lastName : '',
        email : '',
        phoneNumber : '',
        password: '',
        age : '',
        gender : '',
        interest : [],
        birthDate : ''
    })
    function handleSubmit(e){
        e.preventDefault()
        console.log(formData)
    }
   function handleChange(e) {
  const { name, value, checked, type } = e.target;

  setFormData(prev => {
    
    if (type === "checkbox" && Array.isArray(prev['interest'])) {
      let updatedArray = [...prev['interest']];

      if (checked) {
        updatedArray.push(name);
      } else {
        updatedArray = updatedArray.filter(item => item !== name);
      }

      return {
        ...prev,
        interest: updatedArray,
      };
    } else{
          return {
      ...prev,
      [name]: value,
    };
    }  
  });
}

  return (
    <div>
        <form onSubmit={handleSubmit}>
            <div>
                <label>FirstName : </label>
                <input type='text' name='firstName' value={formData.firstName} onChange={handleChange}/>
            </div>
            <div>
                <label>LastName : </label>
                <input type='text' name='lastName' value={formData.lastName} onChange={handleChange}/>
            </div>
            <div>
                <label>Email : </label>
                <input type='text' name='email' value={formData.email} onChange={handleChange}/>
            </div>
            <div>
                <label>PhoneNumber : </label>
                <input type='text' name='phoneNumber' value={formData.phoneNumber} onChange={handleChange}/>
            </div>
            <div>
                <label>Password : </label>
                <input type='password' name='password' value={formData.password} onChange={handleChange}/>
            </div>
            <div>
                <label>Age : </label>
                <input type='number' name='age' value={formData.age} onChange={handleChange}/>
            </div>
            <div>
                <label>Gender : </label>
                <select name='gender' value={formData.gender} onChange={handleChange}>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                </select>
            </div>
            <div>
                <label>Interest  : </label>
                <label >
                    <input type="checkbox" name='coding' checked={formData.interest.includes('coding')} onChange={handleChange} />
                    Coding
                </label>
                <label >
                    <input type="checkbox" name='reading' checked={formData.interest.includes('reading')} onChange={handleChange}/>
                    Reading
                </label>
            </div>
            <div>
                <label>Date of Birth</label>
                <input type='date' name='birthDate' value={formData.birthDate} onChange={handleChange}/>
            </div>
            <button type='submit'>Submit</button>
        </form>
    </div>
  )
}

export default FormValidation