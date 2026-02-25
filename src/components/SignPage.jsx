import React from 'react'
import { Link } from 'react-router-dom'

const SignPage = () => {
  return (
    <div>
      <h1 className='text-4xl mb-4'>Signin</h1>
      <form action="" className='flex flex-col gap-5 items-center'>
        <input type="text" placeholder='Username...' className='p-2 border rounded sm:w-100'/>
        <input type="text" placeholder='Email...' className='p-2 border rounded sm:w-100'/>
        <input type="password" placeholder='Password...' className='p-2 border rounded sm:w-100' />
        <button className='bg-blue-700 text-white py-2 rounded w-50'>Register</button>
        <p>Do you have account? <Link to='/login' className='text-blue-600 underline'>Login</Link></p>
      </form>
    </div>
  )
}

export default SignPage
