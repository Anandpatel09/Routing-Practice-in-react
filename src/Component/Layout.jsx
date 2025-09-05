import React from 'react'
import { Link, Outlet } from 'react-router-dom'
import Footer from './Footer'


const Layout = () => {
  return (
    <div>

        <nav className="navbar">
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About</Link>

        </nav>

        <div className="page-content">
            <Outlet/>
        </div>

        <Footer/>
    </div>
  )
}

export default Layout