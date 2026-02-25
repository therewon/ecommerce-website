import React from 'react'
import { Link } from 'react-router-dom'

const LoginPage = () => {
  return (
    <div>
      <h1 className='text-4xl mb-4'>Login</h1>
      <form action="" className='flex flex-col gap-5 items-center'>
        <input type="text" placeholder='Username...' className='p-2 border rounded sm:w-100'/>
        <input type="password" placeholder='Password...' className='p-2 border rounded sm:w-100' />
        <button className='bg-blue-700 text-white py-2 rounded w-50'>Login</button>
      </form>
    <div>
        <p>Don't you have account? <Link to='/signin' className='text-blue-600 underline'>Signin</Link></p>
    </div>
    </div>
  )
}

export default LoginPage
