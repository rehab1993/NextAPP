import RegisterForm from './RegisterForm'

const RegisterPage = () => {
  return (
     <section className='fix-height container m-auto px-7 flex items-center justify-center flex-col '>
    <div className='m-auto rounded-lg p-5 md:w-2/3 bg-red'>
      <h1 className='text-3xl font-bold'>Create New Account </h1>
       <RegisterForm/>
    </div>
 


   </section>
  )
}

export default RegisterPage