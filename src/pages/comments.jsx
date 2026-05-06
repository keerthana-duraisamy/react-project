import React, { useState } from 'react'

const Comments = () => {

  var[user,setUser]=useState({
    name:" ",
    comment:" ",
  });
  
 var[userData,setUserData]=useState([]);
  
 console.log(userData)

  return (
    <div className='flex flex-col gap-5 p-5'>
        <div className='flex flex-col gap-3'>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" className='outline-none border p-1' placeholder='Enter your name' 
            onChange={(e)=>{
              setUser((prev)=>{
                return{...prev,name:e.target.value};
              });
            }}/>
        </div>
        
        <div className='flex flex-col gap-3'>
            <label htmlFor="name">Comment:</label>
            <input type="text" id="name" className='outline-none border p-1' placeholder='Enter your comment' 
            onChange={(e)=>{
              setUser((prev)=>{
                return{...prev,comment:e.target.value};
              });
            }}/>
        </div>

        <div className=''>
          <button className='py-1 w-full bg-blue-700 text-white rounded-lg font-bold text-xl' 
          onClick={()=>{
            setUserData((prev)=>{
              return[...prev,user]
            });
          }}>Post</button>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {
            userData.map((item,i)=>{
              return <div key={i} className='flex flex-col gap-2 bg-slate-400 p-1 rounded-lg'>
              
                  <h1 className='font-bold'>{item?.name}</h1>
                  <p>{item?.comment}</p>
             
                
              </div>
            })
          }
        </div>
        
    </div>
  );
};

export default Comments;