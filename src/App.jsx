import React from 'react'
import { Routes, Route } from 'react-router-dom';
import LandingPage from './Components/Dashboard/LandingPage'
import CoinleDashboard from './Components/Dashboard/DashNav'
import DashboardContent from './Components/Dashboard/Dashboard'
import { Wallet } from './Components/Dashboard/Wallet';
import Portfolio from './Components/Dashboard/Portfolio';
import Exchange from './Components/Dashboard/Exchange';
import { Transaction } from './Components/Dashboard/Transaction';
import Settings from './Components/Dashboard/Settings';

export const App = () => {
  return (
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
  );
};

export default App