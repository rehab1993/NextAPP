"use client"
import React,{useState} from 'react'
import {useRouter} from 'next/navigation'


const SearchArticleInput = () => {
    const router = useRouter();
    const [searchText,setSearchText]=useState('')
    
    const formSubmitHandler=(e : React.FormEvent)=>{
        e.preventDefault();  
        router.push(`articles/search?searchText=${searchText}`)

    }

  return (

     <form onSubmit={formSubmitHandler} className="flex flex-col w-full max-w-sm mx-auto my-6 bg-white p-6 rounded-lg shadow-md">
  <input
    className="mb-4 border rounded p-2 my-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
    type="search"
    placeholder="Enter Article Name"
    value={searchText}
    onChange={(e) => setSearchText(e.target.value)}
  />
 
</form>

  )
}

export default SearchArticleInput;