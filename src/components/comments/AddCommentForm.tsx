"use client"
import React,{useState} from 'react'
import {toast} from 'react-toastify'



const AddCommentForm = () => {
    const [text,setText]=useState('')
    
    const formSubmitHandler=(e : React.FormEvent)=>{
        e.preventDefault();  
        if( text ==='') return toast.error('Comment text is required')

    }

  return (

     <form onSubmit={formSubmitHandler} className="flex flex-col w-full max-w-sm mx-auto my-6 bg-white p-6 rounded-lg shadow-md">
  <input
    className="mb-4 border rounded p-2 my-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="text"
    placeholder="Add your comment"
    value={text}
    onChange={(e) => setText(e.target.value)}
  />
    <button type='submit' className='bg-green-700'>Add Comment</button>
 
</form>

  )
}

export default AddCommentForm;