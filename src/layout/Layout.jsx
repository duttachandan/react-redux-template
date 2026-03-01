import React from 'react'
import Navbar from "../utils/Navbar"
import Footer from "../utils/Footer"
import { Outlet } from 'react-router'

const Layout = () => {
    return (
        <>
            <Navbar />
            <Outlet />
            <Footer />
        </>
    )
}

export default Layout
