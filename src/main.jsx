import React, { useEffect, useState } from "react";
import ReactDom from "react-dom/client";
import "./index.css";


import {createBrowserRouter, Link, NavLink, Outlet, Route, RouterProvider, useParams} from 'react-router-dom';
import appRoute from "./route/approute";


const ReactRoot = ReactDom.createRoot(document.getElementById("root"));
ReactRoot.render(<RouterProvider router={appRoute}/>);