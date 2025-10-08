import React from 'react'
import { Routes, Route } from 'react-router-dom'; // Remove BrowserRouter import
import Navbar from './Components/Navbar'
import PopularWallet from './Components/Wallet'
import WhyChooseUsSection from './Components/Why'
import PricingSection from './Components/Pricing'
import Footer from './Components/Footer'
import MarketTrend from './Components/Market'
import CoinleDashboard from './Components/Dashboard/DashNav'
import DashboardContent from './Components/Dashboard/Dashboard'
import { Wallet } from './Components/Dashboard/Wallet';
import  Portfolio  from './Components/Dashboard/Portfolio';
import  Exchange  from './Components/Dashboard/Exchange';
import { Transaction } from './Components/Dashboard/Transaction';
import  Settings  from './Components/Dashboard/Settings';

// Landing Page Component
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
  );
};

export const App = () => {
  return (
    <div className="w-full min-h-screen">
      <Routes>
        {/* Landing Page Route */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Dashboard Routes */}
        <Route path="/dashboard/*" element={<CoinleDashboard />}>
          <Route index element={<DashboardContent />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="exchange" element={<Exchange />} />
           <Route path="transactions" element={<Transaction />} />
            <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App