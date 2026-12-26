import React from 'react'
import { Link } from 'react-router-dom'
import { FaGlobe } from "react-icons/fa";

const Navbar = () => {
  return (
    <>
   <header>
        <div className="container">
            <div className="main-header">

                <div className="logo">
                    <Link to='/'>Live <span>Streaming</span></Link>
                </div>

                <nav className="nav-links">
                    <Link to='/'>Home</Link>
                    <Link to='/about'>About Us</Link>
                    <Link to='/subscription'>Subscription</Link>
                </nav>

                <div className="header-right">

                    <div className="search-box">
                        <i className="fas fa-search"></i>
                        <input type="text" placeholder='Search live...'/>
                    </div>

                    <div className="language-box">
                        <FaGlobe />
                        <select className="language-select">
                            <option>EN</option>
                            <option>HN</option>
                        </select>
                    </div>
                    
                    <div className="navform">
                        <a href="#">Login / Signup</a>
                    </div>

                </div>
            </div>
        </div>
    </header>
    </>
  )
}

export default Navbar