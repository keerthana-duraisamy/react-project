import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/applayout";
import Home from "../pages/home";
import Comments from "../pages/comments";
import Product from "../components/Product";
import ErrorPage from "../pages/ErrorPage";
import Contact from "../Contact/contact";
import ImagePage from "../pages/imagePage";
import ComponentA from "../props/ComponentA";
import { lazy, Suspense } from "react";



const ProductDetails=lazy(()=>import ("../pages/ProductDetails"));

const appRoute=createBrowserRouter([
    {
        path:"/",
        element:<AppLayout />,
        children:[
            {
                path:"/",
                element:<Home />
            },
            {
                path:"/Comments",
                element:<Comments />
            },
            {
                path:"/Products",
                element:<Product />,
            },
            {
                path:"/ProductDetails/:product_Id",
                element: (
                    <Suspense fallback={<div>"loading......"</div>}>
                        <ProductDetails />
                    </Suspense>
                )
            },
            {
                path:"/contact",
                element:<Contact />,
            },
             {
                path:"/images",
                element:<ImagePage />,
            },
            {
                path:"/props",
                element:<ComponentA />
            }
        ],
        errorElement:<ErrorPage />
    }
      
]);

export default appRoute;