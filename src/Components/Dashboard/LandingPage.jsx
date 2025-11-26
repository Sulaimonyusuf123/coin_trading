import React from 'react'
import Navbar from '../Navbar'
import PopularWallet from '../Wallet'
import WhyChooseUsSection from '../Why'
import PricingSection from '../Pricing'
import Footer from '../Footer'
import MarketTrend from '../Market'

const LandingPage = () => {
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

export default LandingPage