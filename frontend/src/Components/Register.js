import React from 'react'
import { useState } from 'react'
import axios from 'axios'
const Register = () => {
    
    const[firstname,setFirstname]=useState('')
    const[lastname,setLastname]=useState('')
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const[confirm_password,setConfirm_password]=useState('')
    const[regno,setRegno]=useState('')
    const[phone,setPhone]=useState('')
    const [message,setMessage]=useState("")
    const api=process.env.REACT_APP_URL
    console.log(api)
  const handleSubmit=(e)=>{
    e.preventDefault();
     const data={
      firstname,lastname,email,password,confirm_password,regno,phone
    }
    console.log(data)
    axios.post(`${api}data/`,data)
    .then((response)=>{
        setMessage(response.data.message)
        
    })
    .catch((error)=>{
        setMessage(error.message)
    })

  }


  return (
    <div>
       <center><h1>Welcome to register</h1>
       <form onSubmit={handleSubmit}>
         <label htmlFor='firstname'>First Name: </label>
         <input type='text'placeholder='Enter your first name'id='firstname' value={firstname} onChange={(e)=>setFirstname(e.target.value)}/> <br></br>
         <label htmlFor='lastname'>Last Name: </label>
         <input type='text'placeholder='Enter your last name'id='lastname' value={lastname}onChange={(e)=>setLastname(e.target.value)}/><br></br>
         <label htmlFor='email'>Email: </label>
         <input type='text'placeholder='Enter your email'id='email' value={email} onChange={(e)=>setEmail(e.target.value)}/><br></br>
         <label htmlFor='password'>Password: </label>
         <input type='text'placeholder='Enter your Pass'id='password' value={password} onChange={(e)=>setPassword(e.target.value)}/><br></br>
         <label htmlFor='cp'>Confirm pass: </label>
         <input type='text'placeholder='Confirm pass'id='cp' value={confirm_password}onChange={(e)=>setConfirm_password(e.target.value)}/><br></br>
         <label htmlFor='phone'>Phone no: </label>
         <input type='text'placeholder='Enter your phone number'id='phone' value={phone}onChange={(e)=>setPhone(e.target.value)}/><br></br>
         <label htmlFor='reg'>Regester no: </label>
         <input type='text'placeholder='Enter your reg no'id='reg'value={regno}onChange={(e)=>setRegno(e.target.value)}/><br></br>
         {/* <label htmlFor='message'>Message: </label>
         <input type='text'placeholder='Enter your message'id='message'value={message}onChange={(e)=>setMessage(e.target.value)}/><br></br> */}
         <button><h3>Register</h3></button>
         {message && <p>{message}</p>}
      
       </form>
        </center>
    </div>
  )
}

export default Register