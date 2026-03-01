import React from 'react'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'


// Custom Component Import
import Layout from "./layout/Layout"
import Home from "./routes/Home"
import About from "./routes/About"



const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        // loader: 
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'about',
                element: <About />
            }
        ],
    },
]);


const Routes = () => {
    return (
        <RouterProvider router={router} />
    )
}

export default Routes
