import React from 'react'
import './Navbar.css'
import { NavLink } from 'react-router-dom'
const Navbar = () => {
    return (
        <>
            <div className="banknavbar">
                <div className="banknav">
                    <div className="brand">Banking Dashboard</div>
                    <div className="navlinks">
                        <ul>
                           
                            <li><NavLink to="/purchase">Purchase</NavLink></li>
                            <li><NavLink to="/customers">Customers</NavLink></li>
                             <li><NavLink to="/bank">Dwonload Transactions</NavLink></li>
                           
                        </ul>
                    </div>

                </div>
            </div>
           
        </>

    )
}

export default Navbar
