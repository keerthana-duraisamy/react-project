import React, { useState } from 'react'

const Reactnormalform = () => {

  // const [name,setName]=useState("");
  // const [email,setEmail]=useState("");

  const [user,setUser]=useState({
    name:"",
    email:"",
  })

  const [userdata,setUserdata]=useState([]);
  console.log(`Name:${user.name} Email:${user.email}`)
  return (
    <div className='p-5'>
      <div className='flex flex-col gap-5'> 
          <h1 className='text-[25px] font-bold'>Register Form</h1>
        <div className='flex flex-col p-2'>
          <label htmlFor="name">Name</label>
          <input type="text" id='name' name='name' placeholder='Enter your name' value={user.name} className='p-2 border outline-none' onChange={(e)=>{
            setUser((prev)=>{
              return {...prev,name:e.target.value}
            })
          }}/>
        </div>

        <div className='flex flex-col p-2'> 
          <label htmlFor="email">Email</label>
          <input type="email" id='email' name='email' placeholder='Enter your email' value={user.email} className='p-2 border  outline-none' onChange={(e)=>{
            setUser((prev)=>{
              return{...prev,email:e.target.value};
            })
          }}/>
        </div>

        <div>
          <button className='bg-green-600 text-white px-7 py-1 rounded-lg font-bold' onClick={(e)=>{
            setUserdata((prev)=>{
              [...prev,user];
              setUser({
                name:"",

                email:"",
              });
              
            });
          }}>REGISTER</button>
        </div>

      </div>
      
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-5'>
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
      </div>
       
      
    </div>
  )
}

export default Reactnormalform;