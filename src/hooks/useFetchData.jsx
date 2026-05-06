import React, { useEffect, useState } from 'react'

const useFetchData = () => {
    
    const[ProductData,setProductData]=useState([]);
    const[isLoading,setIsLoading]=useState(false);

    const fetchProductData=async ()=>{
        try{
           setIsLoading(true);
           const res=await fetch("https://dummyjson.com/products");
           const data=await res.json();
        //    console.log(data);
           setProductData(data.products);
           setIsLoading(false);
            // console.log("product data",ProductData)
        }
        catch(error){
            console.log("failed to fetch data",error); 
        }
    };

    useEffect(()=>{
         fetchProductData();
    },[]);

  return {ProductData,isLoading};

}

export default useFetchData;
