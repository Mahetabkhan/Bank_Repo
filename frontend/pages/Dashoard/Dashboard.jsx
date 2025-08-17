import React from 'react'
import './Dashboard.css'
import Navbar from '../../Components/Navbar/Navbar'
import Customers from '../Customers/Customers'
import { Outlet } from 'react-router-dom'

const Dashboar = () => {
  return (
    <>
    <div className='dashboard-container'>
<div className='row'>
        <div className='sidebar col-lg-3 col-md-2 col-sm-2 col-2'>
            <Navbar/>
        </div>
        <div className='main-content p-0 col-lg-9 col-md-10 col-sm-10 col-10'>
            <h1 className='welcome'>Welcome to the Banking Dashboard</h1>
            <Outlet />
        </div>
    </div>
    </div>
    
    </>
    
  )
}

export default Dashboar
