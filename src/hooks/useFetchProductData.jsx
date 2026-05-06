import React, { useEffect, useState } from 'react'

const useFetchProductData = (daata1) => {
    const [productdetaildata,setproductdetaildata]=useState([]);
    const [isLoading,setIsLoading]=useState(false);

    const fetchProductDeatils=async()=>{
        try {
            setIsLoading(true);
            const res=await fetch(`https://dummyjson.com/products/${daata1?.product_Id}`);
            const data=await res.json();
            setproductdetaildata(data);
            setIsLoading(false);
            console.log(data);

        } catch (error) {
            console.log(error);
        }
    }
    
useEffect(()=>{
    fetchProductDeatils();
},[])

console.log(productdetaildata)

    if (!productdetaildata) {
        return <div className="flex justify-center items-center h-screen text-gray-500">Loading...</div>;
    }



  return {isLoading,productdetaildata};
}

export default useFetchProductData
