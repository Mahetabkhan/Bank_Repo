import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Purchase from '../pages/Purchase/Purchase'
import Customers from '../pages/Customers/Customers'
import Dashboard from '../pages/Dashoard/Dashboard'
import Bank from '../pages/Bank/Bank'

const App = () => {
  const router=createBrowserRouter([
    {
      path: '/',
      element: <Dashboard />,
      children: [
         {
          path: '/bank',
          element: <Bank />,
        },
        {
          path: '/purchase',
          element: <Purchase />,
        },
        {
          path: '/customers',
          element: <Customers />,
        },
        // {
        //   path: 'contact',
        //   element: <Contact />,
        // },
        // {
        //   path: 'services',
        //   element: <Services />,
        // },
      ],
    },
  ])
  return (
    <>
    <RouterProvider router={router}></RouterProvider>
    </>
    
  )
}

export default App
