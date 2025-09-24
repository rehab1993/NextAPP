import Loginform from  './loginform'

const LoginPage = () => {
  return (
   <section className='fix-height container m-auto px-7 flex items-center justify-center flex-col '>
    <div className='m-auto rounded-lg p-5 md:w-2/3 bg-red'>
      <h1 className='text-3xl font-bold'>Login </h1>
       <Loginform/>
    </div>
 


   </section>
  )
}

export default LoginPage