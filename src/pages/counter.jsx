import React, { useState } from "react";


const Counter=()=>{

var [value,setValue]=useState(0);
var [name,setName]=useState("ram");
var [valid,setValid]=useState(true);


return(
    <div className="p-5">
        <div  className="flex flex-col gap-5 items-center justify-start">
            <div>
                <h1 className="font-bold text-2xl">Counter</h1>
                <h1 className="font-bold text-[20px]">{value}</h1>
            </div>
    
            <div className="flex gap-4">
                <button className="bg-green-700 text-white px-6 py-3 rounded-lg"
                onClick={()=>{
                    setValue(value+1);
                }}>+</button>
                <button className="bg-red-700 text-white px-6 py-3 rounded-lg" 
                onClick={()=>{
                    setValue(value-1)
                    console.log(value);
                }}>-</button>
            </div>
        </div>

        <div  className="flex flex-col gap-5 items-center justify-start">
            <div>
                <h1 className="font-bold text-2xl">Counter</h1>
                <h1 className="font-bold text-[20px]">{name}</h1>
            </div>
    
            <div className="flex gap-4">
                <button className="bg-green-700 text-white px-6 py-3 rounded-lg"
                onClick={()=>{
                    setName("sam");
                }}>Change</button>
              
            </div>
        </div>

        <div  className="flex flex-col gap-5 items-center justify-start">
            <div>
                <h1 className="font-bold text-2xl">Boolean</h1>
                <h1 className="font-bold text-[20px]">{valid ?"On":"Off"}</h1>
            </div>
    
            <div className="flex gap-4">
                <button className={`text-white px-6 py-3 rounded-lg ${valid ? "bg-green-600":"bg-red-600"}`}
                onClick={()=>{
                    setValid(!valid);
                }}>
                    
                    {valid?"off":"on"}</button>
              
            </div>
        </div>


    </div>

    
        
);


};





export default Counter;