import React from 'react'
import Header from './Components/Header'
import { Outlet } from 'react-router-dom'
import Footer from './Components/Footer'
import ScrollToTop from './ScrolltoTop'

const Layout = () => {
  return (
    <>
    <ScrollToTop/>
      <Header/>
      <Outlet/>
      <Footer/>
    </>
  )
}

export default Layout
