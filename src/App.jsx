import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import KitchenwareEssentials from './components/KitchenwareEssentials'
import LatestKitchenware from './components/LatestKitchenware'
import ProductCategories from './components/ProductCategories'
import OurPartner from './components/OurPartner'
import Testimonials from './components/Testimonials'
import StayConnected from './components/StayConnected'
import Footer from './components/Footer'
import { BrowserRouter } from 'react-router-dom'

function App() {

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <HeroSection/>
        <KitchenwareEssentials/>
        <LatestKitchenware/>
        <ProductCategories/>
        <OurPartner/>
        <Testimonials/>
        <StayConnected/>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
