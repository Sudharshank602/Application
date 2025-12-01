import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const [email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[message,setMessage]=useState("")
  const navigate=useNavigate()
  const api=process.env.REACT_APP_URL
  console.log(api)
  const handleSubmit=(e)=>{
    e.preventDefault();
     const data={
      email,password
    }
    console.log(data)
    axios.post(`${api}login/`,data)
    .then((response)=>{
      const msg=response.data.message
      if(msg==="Login successful")
      {
        navigate('/home',{state:{email}})
      }
      else{
        setMessage(response.data.message)
      }
      
    })
    .catch((error)=>{
      setMessage(error.message)
    })

  }
  return (
    <div><center>
        <hi>Welcome to login page</hi>
        <form onSubmit={handleSubmit}>
       <label htmlFor='email'>Email: </label>
         <input type='text'placeholder='Enter your email'id='email'value={email} onChange={(e)=>setEmail(e.target.value)}></input><br></br>
         <label htmlFor='password'>Password: </label>
         <input type='text'placeholder='Enter your Pass'id='password'value={password} onChange={(e)=>setPassword(e.target.value)}></input><br></br>
        <button><h3>Register</h3></button>
         {message && <p>{message}</p>}
        </form></center>
    </div>
  )

}

export default Login
