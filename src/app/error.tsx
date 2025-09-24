"use client"
import Link from 'next/link'
interface ErrorPageProps  {
    error:Error;
    reset:()=>void;
}


const ErrorPage = ({error,reset}:ErrorPageProps) => {
  return (
    <div className='container m-auto px-5 text-center py-20'>
         <div className="text-3xl font-bold text-red-600">
            Something went wrong

        </div>
        <h2 className='text-gray-700'> Error Message :{error.message}</h2>
        <button className='text-xl bg-purple-700 hover:bg-purple-800 w-full md:w-1/4 lg:w-1/6  m-auto mt-6 p-1 text-white rounded-lg' onClick={()=>reset()}>Try again</button>
        <Link className='text-xl underline text-blue-600 block mt-6' href='/'>Go to home page</Link>

    </div>

  )
}

export default ErrorPage