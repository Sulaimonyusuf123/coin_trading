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
        background: `linear-gradient(163.5deg, #11073aff 1.15%,  #0d0622ff 1.15%, #120738ff 1.15%), linear-gradient(348.8deg,  #140a35ff 1.15%, #170d3aff 1.15%, #120931ff 1.15%,  #0e072aff 1.15%)`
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