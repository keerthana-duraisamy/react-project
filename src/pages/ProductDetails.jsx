import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import useFetchProductData from "../hooks/useFetchProductData";

const ProductDetails=()=>{
    const daata1=useParams();
    console.log(daata1);
    
    const {isLoading,productdetaildata}=useFetchProductData(daata1);


//     const [productdetaildata,setproductdetaildata]=useState([]);

//     const fetchProductDeatils=async()=>{
//         try {
//             const res=await fetch(`https://dummyjson.com/products/${daata1?.product_Id}`);
//             const data=await res.json();
//             setproductdetaildata(data);
//             console.log(data);

//         } catch (error) {
//             console.log(error);
//         }
//     }
    
// useEffect(()=>{
//     fetchProductDeatils();
// },[])

console.log(productdetaildata)

//     if (!productdetaildata) {
//         return <div className="flex justify-center items-center h-screen text-gray-500">Loading...</div>;
//     }

if(isLoading){
  return <div className="flex justify-center items-center h-screen text-gray-500">Loading...</div>;

}
else{
  return(
        <div>
            <section className="py-8 bg-white md:py-16 dark:bg-gray-900 antialiased">
  <div className="max-w-screen-xl px-4 mx-auto 2xl:px-0">
    <div className="lg:grid lg:grid-cols-2 lg:gap-8 xl:gap-16">
      <div className="shrink-0 max-w-md lg:max-w-lg mx-auto">
        <img
          className="w-full rounded-lg"
          src={productdetaildata.thumbnail}
          alt={productdetaildata.title}
        />
      </div>
      <div className="mt-6 sm:mt-8 lg:mt-0">
        <h1 className="text-xl font-semibold text-gray-900 sm:text-2xl dark:text-white">
          {productdetaildata.title}
        </h1>
        <div className="mt-4 sm:items-center sm:gap-4 sm:flex">
          <p className="text-2xl font-extrabold text-gray-900 sm:text-3xl dark:text-white">
            ${productdetaildata.price}
          </p>
          <div className="flex items-center gap-2 mt-2 sm:mt-0">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }, (_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(productdetaildata.rating)
                      ? "text-yellow-300"
                      : "text-gray-300"
                  }`}
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width={24}
                  height={24}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z" />
                </svg>
              ))}
            </div>
            <p className="text-sm font-medium leading-none text-gray-500 dark:text-gray-400">
              ({productdetaildata.rating})
            </p>
            <a
              href="#"
              className="text-sm font-medium leading-none text-gray-900 underline hover:no-underline dark:text-white"
            >
              {productdetaildata.reviews?.length ?? 0} Reviews
            </a>
          </div>
        </div>
        <div className="mt-6 sm:gap-4 sm:items-center sm:flex sm:mt-8">
          <a
            href="#"
            title=""
            className="flex items-center justify-center py-2.5 px-5 text-sm font-medium text-gray-900 focus:outline-none bg-white rounded-lg border border-gray-200 hover:bg-gray-100 hover:text-primary-700 focus:z-10 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-700 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:text-white dark:hover:bg-gray-700"
            role="button"
          >
            <svg
              className="w-5 h-5 -ms-2 me-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12.01 6.001C6.5 1 1 8 5.782 13.001L12.011 20l6.23-7C23 8 17.5 1 12.01 6.002Z"
              />
            </svg>
            Add to favorites
          </a>
          <a
            href="#"
            title=""
            className="text-white mt-4 sm:mt-0 bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-primary-600 dark:hover:bg-primary-700 focus:outline-none dark:focus:ring-primary-800 flex items-center justify-center"
            role="button"
          >
            <svg
              className="w-5 h-5 -ms-2 me-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width={24}
              height={24}
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6"
              />
            </svg>
            Add to cart
          </a>
        </div>
        <hr className="my-6 md:my-8 border-gray-200 dark:border-gray-800" />
        <p className="mb-6 text-gray-500 dark:text-gray-400">
          {productdetaildata.description}
        </p>
        <p className="text-gray-500 dark:text-gray-400">
          <span className="font-semibold text-gray-700 dark:text-gray-300">Brand:</span> {productdetaildata.brand} &nbsp;|&nbsp;
          <span className="font-semibold text-gray-700 dark:text-gray-300">Category:</span> {productdetaildata.category} &nbsp;|&nbsp;
          <span className="font-semibold text-gray-700 dark:text-gray-300">Stock:</span> {productdetaildata.stock}
        </p>
      </div>
    </div>
  </div>
            </section>
        </div>
    )
}
}

export default ProductDetails;