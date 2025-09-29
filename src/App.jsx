import React from 'react'
import Navbar from './Components/Navbar'
import PopularWallet from './Components/Wallet'
import WhyChooseUsSection from './Components/Why'
import PricingSection from './Components/Pricing'
import Footer from './Components/Footer'
import MarketTrend from './Components/Market'

export const App = () => {
  return (
    <div 
      className="w-full min-h-screen"
      style={{
        background: `linear-gradient(163.5deg, #020009ff 1.15%, #010109ff 18.57%, #000617 34.61%), linear-gradient(348.8deg, #05021aff 2.44%, #09092E 14.03%, #000617 30.32%, rgba(0, 6, 23, 0) 32.63%)`
      }}
    >
      <Navbar/>
      <PopularWallet/>
      <WhyChooseUsSection/>
      <PricingSection/>
      <MarketTrend/>
      <Footer/>
    </div>
  )
}

export default App