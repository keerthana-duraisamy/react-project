import React from 'react';
import { useForm } from "react-hook-form";
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const Reacthookform = () => {
  const schema = z.object({
  name: z.string().min(2, { message: 'Required' }),
  email: z.string().email({message:'Invalid email'}),
});

 const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });
  const handleFormSubmit=(data)=>{
    console.log(data);
    
  }

  return (
    <form className='p-5' onSubmit={handleSubmit(handleFormSubmit)}>
      <div className='flex flex-col gap-5'> 
          <h1 className='text-[25px] font-bold'>Register Form</h1>
        <div className='flex flex-col p-2'>
          <label htmlFor="name">Name</label>
          <input type="text" id='name' name='name' placeholder='Enter your name'  className='p-2 border outline-none'
            {...register("name")}
          />
          {errors.name?.message && <p>{errors.name?.message}</p>}
        </div>

        <div className='flex flex-col p-2'> 
          <label htmlFor="email">Email</label>
          <input type="email" id='email' name='email' placeholder='Enter your email'  className='p-2 border  outline-none' 
               {...register("email")}
          />
          {errors.email?.message && <p>{errors.email?.message}</p>}
        </div>

        <div>
          <button className='bg-green-600 text-white px-7 py-1 rounded-lg font-bold' >REGISTER</button>
        </div>

      </div>
      
      {/* <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-5'>
           {
            userdata.map((item,i)=>{
            return(
             <div key={i} className='bg-slate-600 text-white flex flex-col gap-3 p-1 rounded-lg'>
              <p>{item?.name}</p>
              <p>{item?.email}</p>
            </div>
            )
          })
        }
      </div> */}
       
      
    </form>
  )
}

export default Reacthookform;