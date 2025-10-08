import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { Menu, Search, Bell, Home, Wallet, BarChart3, RefreshCw, ArrowLeftRight, TrendingUp, LineChart, CreditCard, Bot, Users, Gift, ChevronDown } from 'lucide-react';
import logo from "../Dashboard/Image/logo.png"
import giftbox from "../Dashboard/Image/giftbox.png"
import us from "../Dashboard/Image/us.png"

export default function CoinleDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notificationCount] = useState(3);
  const location = useLocation();

  // Helper function to check if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background: `linear-gradient(163.5deg, #11073aff 1.15%,  #0d0622ff 1.15%, #120738ff 1.15%), linear-gradient(348.8deg,  #140a35ff 1.15%, #170d3aff 1.15%, #120931ff 1.15%,  #0e072aff 1.15%)`
      }}
    >
      {/* Top Header - Full Width */}
      <header className="sticky top-0 z-50 border-b border-slate-800 px-6 py-3 h-[75px]" style={{ backgroundColor: '#0B1739' }}>
        <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="Coinle Logo"
              className="w-8 h-8 object-contain"
            />
            <span className="text-xl font-bold text-white">Coinie</span>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Menu className="text-slate-400" size={24} />
            </button>

            {/* Search Bar */}
            <div className="relative ml-8">
              <input
                type="text"
                placeholder="Search..."
                className="w-80 bg-slate-800/50 border border-slate-700 rounded-lg pl-4 pr-12 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-purple-500 p-2 rounded-lg hover:from-purple-500 hover:to-purple-400 transition-all">
                <Search size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Status: Verified */}
            <div className="flex items-center gap-2 px-4 py-2">
              <span className="text-sm font-medium" style={{ color: '#2AB57D' }}>Status: Verified</span>
              <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#2AB57D' }}>
                <svg className="w-3 h-3 text-white" fill="none" strokeWidth="3" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            {/* Country Flag */}
            <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <img
                src={us}
                alt="US Flag"
                className="w-6 h-6 object-contain"
              />
            </button>

            {/* Notifications */}
            <button className="relative p-2 hover:bg-slate-800 rounded-lg transition-colors">
              <Bell className="text-slate-400" size={22} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* User Profile */}
            <Link
              to="/dashboard/settings"
              className={`flex items-center gap-3 pl-3 pr-4 py-2 rounded-lg transition-colors ${isActive('/dashboard/settings')
                  ? 'bg-purple-500/20 ring-2 ring-purple-500/50'
                  : 'hover:bg-slate-800'
                }`}
            >
              <div className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold ${isActive('/dashboard/settings')
                  ? 'bg-gradient-to-br from-purple-500 to-blue-500 ring-2 ring-purple-400'
                  : 'bg-gradient-to-br from-purple-600 to-blue-600'
                }`}>
                <span className="text-white">SL</span>
              </div>
              <span className={`font-medium ${isActive('/dashboard/settings') ? 'text-purple-400' : 'text-white'
                }`}>
                Shawn L.
              </span>
              <ChevronDown className={`${isActive('/dashboard/settings') ? 'text-purple-400' : 'text-slate-400'
                }`} size={18} />
            </Link>
          </div>
        </div>
      </header>

      {/* Content Area with Sidebar and Main */}
      <div className="flex">
        {/* Sidebar */}
        <aside className={`${sidebarOpen ? 'w-60' : 'w-0'} transition-all duration-300 border-r border-slate-800 overflow-hidden`} style={{ backgroundColor: '#0B1739' }}>
          <div className="p-6">
            <div className="text-xs text-slate-500 mb-4 uppercase tracking-wider">Menu</div>

            {/* Main Navigation */}
            <nav className="space-y-1">
              <Link to="/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard')
                  ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}>
                <Home size={20} />
                <span className={isActive('/dashboard') ? 'font-medium' : ''}>Dashboard</span>
              </Link>
              <Link to="/dashboard/wallet" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/wallet')
                  ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}>
                <Wallet size={20} />
                <span className={isActive('/dashboard/wallet') ? 'font-medium' : ''}>Wallet</span>
              </Link>
              <Link to="/dashboard/portfolio" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/portfolio')
                  ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}>
                <BarChart3 size={20} />
                <span className={isActive('/dashboard/portfolio') ? 'font-medium' : ''}>Portfolio</span>
              </Link>
              <Link to="/dashboard/transactions" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/transactions')
                  ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}>
                <RefreshCw size={20} />
                <span className={isActive('/dashboard/transactions') ? 'font-medium' : ''}>Transactions</span>
              </Link>
            </nav>

            {/* Trading and Market Section */}
            <div className="mt-6">
              <div className="text-xs text-slate-500 mb-4 uppercase tracking-wider">Trading and Market</div>
              <nav className="space-y-1">
                <Link to="/dashboard/exchange" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/exchange')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <ArrowLeftRight size={20} />
                  <span className={isActive('/dashboard/exchange') ? 'font-medium' : ''}>Exchange</span>
                </Link>
                <Link to="/dashboard/market" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/market')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <TrendingUp size={20} />
                  <span className={isActive('/dashboard/market') ? 'font-medium' : ''}>Live Market</span>
                </Link>
                <Link to="/dashboard/charts" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/charts')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <LineChart size={20} />
                  <span className={isActive('/dashboard/charts') ? 'font-medium' : ''}>Charts</span>
                </Link>
              </nav>
            </div>

            {/* Advance Features Section */}
            <div className="mt-6">
              <div className="text-xs text-slate-500 mb-4 uppercase tracking-wider">Advance Features</div>
              <nav className="space-y-1">
                <Link to="/dashboard/credits" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/credits')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <CreditCard size={20} />
                  <span className={isActive('/dashboard/credits') ? 'font-medium' : ''}>Credits</span>
                </Link>
                <Link to="/dashboard/tradegpt" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/tradegpt')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <Bot size={20} />
                  <span className={isActive('/dashboard/tradegpt') ? 'font-medium' : ''}>TradeGPT</span>
                </Link>
                <Link to="/dashboard/copy-trading" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/copy-trading')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <Users size={20} />
                  <span className={isActive('/dashboard/copy-trading') ? 'font-medium' : ''}>Copy Trading</span>
                </Link>
                <Link to="/dashboard/notifications" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative ${isActive('/dashboard/notifications')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <Bell size={20} />
                  <span className={isActive('/dashboard/notifications') ? 'font-medium' : ''}>Notifications</span>
                  {notificationCount > 0 && (
                    <span className="absolute right-4 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
                      {notificationCount}
                    </span>
                  )}
                </Link>
                <Link to="/dashboard/referral" className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive('/dashboard/referral')
                    ? 'text-purple-400 bg-purple-500/10 border-l-4 border-purple-500'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`}>
                  <Gift size={20} />
                  <span className={isActive('/dashboard/referral') ? 'font-medium' : ''}>Referral Program</span>
                </Link>
              </nav>
            </div>
          </div>

          <div className="p-6">
            <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/50">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <img
                    src={giftbox}
                    alt="Gift Box"
                    className="w-16 h-16 object-contain"
                  />
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full"></div>
                </div>
              </div>
              <h3 className="text-center text-lg font-semibold text-purple-400 mb-3">Unlimited Access</h3>
              <p className="text-center text-slate-300 text-sm mb-5">
                Upgrade your plan from a 'Starter' to select 'Advance'.
              </p>
              <button className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-3 rounded-lg transition-all">
                Upgrade Now
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}