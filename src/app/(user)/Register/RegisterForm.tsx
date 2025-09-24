"use client"
import React,{useState} from 'react'
import {toast} from 'react-toastify'

const RegisterForm = () => {
    const [email,setEmail]=useState('')
    const [password,setPassword] =useState('')
    const [userName,setUserName] =useState('')
    const formSubmitHandler=(e : React.FormEvent)=>{
        e.preventDefault();
        if(email==="") return toast.error("Email is required")
        if(password==="") return toast.error("Password is required")
        if(userName==="") return toast.error("UserName is required")

        console.log({email,password})

    }
  return (

      <form onSubmit={formSubmitHandler} className="flex flex-col">
         <input className="mb-4 border border-rounded p-2" 
       type='text'
        placeholder='Enter your Name'
        value={userName}
        onChange={(e)=>setUserName( e.target.value)} />
      <input className="mb-4 border border-rounded p-2" 
       type='email'
        placeholder='Enter your email'
        value={email}
        onChange={(e)=>setEmail( e.target.value)} />
       <input className="mb-4 border border-rounded p-2"
         type='passsword' 
         placeholder='Enter your password' 
         value={password}
        onChange={(e)=>setPassword(e.target.value)}
         />
       <button type="submit" className="bg-blue-600 p-3 rounded-lg pointer">Register</button>
      </form>
  )
}

export default RegisterForm 