
import Link from 'next/link'
const NotFoundPage = () => {
  return (
    <section className=' flex justify-center align-center flex-col text-center'>
        <h1 className='text-7xl text-gray-700 font-bold '>404</h1>
        <p className='text-gray-700 text-3xl mt-2 mb-2'>Page Not Found</p>
        <Link className='text-xl underline text-blue-300' href='/'>Go to home page</Link>

    </section>
  )
}

export default NotFoundPage