import React from 'react'
import { useForm } from "react-hook-form"
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";


const schema = z.object ({
  name:z.string( {required_error: "required field"}) .min (5,"name must have 5 characters " ),
  email:z.string().email("invalid email address"),
  password:z.string().min (4, "Password must be at least 5 characters") .max(8,"Password max length is 8 characters")
})

const SimpleForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors},
  } = useForm({resolver: zodResolver(schema),});
    const onSubmit = (data) => console.log( "Form Data :", data)
    return (
      <div className="min-h-screen bg-blue-100 flex items-center justify-center px-2 sm:px-0">
        <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-4 sm:p-8 mx-auto sm:w-2/3 md:w-1/2 lg:w-2/5 xl:w-1/3">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-700 pb-6 sm:pb-8 text-center">Login Form</h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 sm:space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                placeholder="Enter Your Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                {...register("name")}
                type="text"
              />
              {errors.name && <div className="text-red-600 font-light text-sm mt-1">{errors.name.message}</div>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                placeholder="Enter Your Email"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                {...register("email")}
                type="text"
              />
              {errors.email && <div className="text-red-600 font-light text-sm mt-1">{errors.email.message}</div>}
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-400"
                {...register("password")}
                type="password"
              />
              {errors.password && <div className="text-red-600 font-light text-sm mt-1">{errors.password.message}</div>}
            </div>
            <div className="flex items-center gap-2">
              <input {...register("checkbox")}
                type="checkbox"
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded" />
              <span className="text-gray-700">I agree to the terms & policy</span>
            </div>
            {errors.checkbox && <div className="text-red-600 font-light text-sm mt-1">{errors.checkbox.message}</div>}
            <button type="submit" className="w-full py-2 px-4 bg-green-700 text-white font-semibold rounded-md shadow hover:bg-green-800 transition-colors">Submit</button>
          </form>
        </div>
      </div>
    );
}

export default SimpleForm;