import React from 'react'
import { Link } from "react-router"
import { useForm } from "react-hook-form"

function Login() {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const onSubmit = (data) => console.log(data)
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
        <div className='min-h-screen bg-gray-200 flex items-center justify-center'>
            <div className=' bg-gray-100 w-full max-w-md p-8 rounded-2xl shadow-md'>
                {/* heading */}
                <h1 className='text-3xl font-semibold text-center mb-8'>Login</h1>

                {/* Email */}
                <div className='mb-5'>
                    <label className='text-gray-700 font-medium' >Email</label>
                    <input {...register("email", { required: true } )}   type="email" placeholder='Enter Email' className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300' />
                    {errors.email && <span className='text-red-600 font-semibold text-sm'>This field is required</span> }

                </div> 

                {/* Password */}
                <div className='mb-5'>
                    <label className='text-gray-700 font-medium '>Password</label>
                    <input {...register("password", { required: true })} type="password" placeholder='Enter Password'  className='w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300' />
                    {errors.password && <span className='text-red-600 font-semibold text-sm'>This field is required</span>}

                </div>

                {/* Button */}
                <button type='sumbit' className='w-full bg-blue-500 text-white py-3 rounded-xl text-lg font-medium hover:bg-blue-700 transition'>Login</button>

                {/* Signup Navigation */}
                <p className='text-center mt-5 text-gray-700'>
                    New account?{" "}
                    <Link to="/signup" className='text-blue-500 cursor-pointer hover:underline'>Signup here</Link>
                </p>
            </div>
        </div>
    </form>
  )
}

export default Login;