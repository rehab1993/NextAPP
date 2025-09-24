"use client"
import React,{useState} from 'react'
import {toast} from 'react-toastify'
import {useRouter} from 'next/navigation'

const Loginform = () => {
    const router =  useRouter();
    const [email,setEmail]=useState('')
    const [password,setPassword] =useState('')
    const formSubmitHandler=(e : React.FormEvent)=>{
        e.preventDefault();
        if(email==="") return toast.error("Email is required")
        if(password==="") return toast.error("Password is required")

        console.log({email,password})
        router.replace('/')

    }
  return (

     <form onSubmit={formSubmitHandler} className="flex flex-col w-full max-w-sm mx-auto bg-white p-6 rounded-lg shadow-md">
  <input
    className="mb-4 border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
  />

  <input
    className="mb-4 border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="password"
    placeholder="Enter your password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
  />

  <button
    type="submit"
    className="bg-blue-600 text-white p-3 rounded-lg cursor-pointer hover:bg-blue-700 transition"
  >
    Log in
  </button>
</form>

  )
}

export default Loginform 