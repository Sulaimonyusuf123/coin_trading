import React, { useState } from 'react'
import chart from "../Dashboard/Image/chart1.png";
import { TrendingUp, TrendingDown } from 'lucide-react';












export const Transaction = () => {
  const [activeTab, setActiveTab] = useState('All');

  // Transaction Notifications Data
  const notifications = [
    {
      id: 1,
      icon: '₿',
      bgColor: 'bg-yellow-500',
      title: 'Someone',
      action: 'send you',
      amount: '0.05 BTC',
      date: '23 Sep, 2025 - 21:22',
      buttons: ['Reject', 'Accept']
    },
    {
      id: 2,
      icon: '₿',
      bgColor: 'bg-yellow-500',
      title: 'Send BTC Failed',
      action: '',
      amount: '',
      date: '23 Sep, 2025 - 21:22',
      buttons: ['Resend']
    },
    {
      id: 3,
      icon: 'Ξ',
      bgColor: 'bg-purple-400',
      title: 'Someone',
      action: 'send you',
      amount: '5 ETH',
      date: '23 Sep, 2025 - 21:22',
      buttons: ['Detail']
    }
  ];

  // Transactions Data
  const transactions = [
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Sell ETH', date: '15 Mar, 2021', amount: '0.56 ETH', label: 'Coin Value', price: '$112.34', color: 'text-red-400' },
    { type: 'Buy LTC', date: '16 Mar, 2021', amount: '1.88 LTC', label: 'Coin Value', price: '$94.22', color: 'text-green-400' },
    { type: 'Buy ETH', date: '17 Mar, 2021', amount: '0.42 ETH', label: 'Coin Value', price: '$84.32', color: 'text-green-400' },
    { type: 'Sell BTC', date: '18 Mar, 2021', amount: '0.018 BTC', label: 'Coin Value', price: '$145.80', color: 'text-red-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Sell ETH', date: '15 Mar, 2021', amount: '0.56 ETH', label: 'Coin Value', price: '$112.34', color: 'text-red-400' },
    { type: 'Buy LTC', date: '16 Mar, 2021', amount: '1.88 LTC', label: 'Coin Value', price: '$94.22', color: 'text-green-400' },
    { type: 'Buy ETH', date: '17 Mar, 2021', amount: '0.42 ETH', label: 'Coin Value', price: '$84.32', color: 'text-green-400' },
    { type: 'Sell BTC', date: '18 Mar, 2021', amount: '0.018 BTC', label: 'Coin Value', price: '$145.80', color: 'text-red-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },
    { type: 'Buy BTC', date: '14 Mar, 2021', amount: '0.016 BTC', label: 'Coin Value', price: '$125.20', color: 'text-green-400' },

  ];

  // Invested Overview Data
  const investedOverview = [
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$178.53' },
    { icon: 'Ξ', bgColor: 'bg-purple-400', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '-20.5 ETH', amountColor: 'text-red-400', price: '$3541.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: 'Ł', bgColor: 'bg-blue-400', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '-1.5 LTC', amountColor: 'text-red-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$178.53' },
    { icon: 'Ξ', bgColor: 'bg-purple-400', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '-20.5 ETH', amountColor: 'text-red-400', price: '$3541.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: 'Ł', bgColor: 'bg-blue-400', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '-1.5 LTC', amountColor: 'text-red-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: 'Ł', bgColor: 'bg-blue-400', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '-1.5 LTC', amountColor: 'text-red-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
    { icon: '₿', bgColor: 'bg-yellow-500', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', amount: '+0.5 BTC', amountColor: 'text-green-400', price: '$5791.45' },
  ];

  // Profits by Investment Data
  const profitsData = [
    { name: 'Bitcion', percentage: 75 },
    { name: 'Ethereum', percentage: 55 },
    { name: 'Solana', percentage: 85 },
    { name: 'Litcion', percentage: 75 },
    { name: 'Dogecoin', percentage: 55 },
    { name: 'Ripple', percentage: 85 },
  ];

  // Activity Data
  const activities = [
    { icon: '₿', bgColor: 'bg-yellow-500', name: 'BTC', type: 'Sell', amount: '$245', color: 'text-red-400' },
    { icon: 'Ξ', bgColor: 'bg-purple-400', name: 'E TH', type: 'Buy', amount: '$245', color: 'text-green-400' },
    { icon: '₮', bgColor: 'bg-teal-400', name: 'USDT', type: 'Sell', amount: '$245', color: 'text-red-400' },
    { icon: 'S', bgColor: 'bg-gray-700', name: 'SOL', type: 'Buy', amount: '$245', color: 'text-green-400' },
    { icon: '₿', bgColor: 'bg-yellow-500', name: 'BTC', type: 'Buy', amount: '$245', color: 'text-green-400' },
  ];

  // Chart data generators
  const generateBarData = () => {
    return Array.from({ length: 40 }, () => Math.random() * 100);
  };

  const generateLineData = () => {
    return Array.from({ length: 50 }, (_, i) => ({
      x: i,
      y: Math.sin(i / 5) * 100 + 200 + Math.random() * 50
    }));
  };

  const barData = generateBarData();
  const lineData = generateLineData();
  return (
    <div className="p-8 min-h-screen text-white" style={{
      background: `linear-gradient(163.5deg, #11073a 1.15%, #0d0622 50%, #120738 100%)`
    }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Transactions</h1>
        <div className="flex items-center gap-3">
          <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
            Deposit
          </button>
          <button className="bg-transparent border-2 border-slate-600 hover:border-slate-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
            Invest Now
          </button>
        </div>
      </div>






      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* My Wallet */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="text-slate-400 text-sm mb-2">My Wallet</div>
              <div className="text-white text-2xl font-semibold mb-3" style={{ fontFamily: 'IBM Plex Sans' }}>
                $ 865.2 k
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-white font-medium px-2 py-1 rounded"
                  style={{
                    fontFamily: 'IBM Plex Sans',
                    fontSize: '12px',
                    fontWeight: 500,
                    background: '#2AB57D'
                  }}
                >
                  +$20.9k
                </span>
                <span className="text-slate-500 font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '13.01px' }}>
                  Since last week
                </span>
              </div>
            </div>
            <div className="h-12 w-24">
              <img src={chart} alt="Wallet Chart" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* Number of Trades */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="text-slate-400 text-sm mb-2">Number of Trades</div>
              <div className="text-white text-2xl font-semibold mb-3" style={{ fontFamily: 'IBM Plex Sans' }}>
                6258
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-white font-medium px-2 py-1 rounded"
                  style={{
                    fontFamily: 'IBM Plex Sans',
                    fontSize: '12px',
                    fontWeight: 500,
                    background: '#FF6B6B'
                  }}
                >
                  -2% Trades
                </span>
                <span className="text-slate-500 font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '13.01px' }}>
                  Since last week
                </span>
              </div>
            </div>
            <div className="h-12 w-24">
              <img src={chart} alt="Trades Chart" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* Invested Amount */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="text-slate-400 text-sm mb-2">Invested Amount</div>
              <div className="text-white text-2xl font-semibold mb-3" style={{ fontFamily: 'IBM Plex Sans' }}>
                $ 4.32 M
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-white font-medium px-2 py-1 rounded"
                  style={{
                    fontFamily: 'IBM Plex Sans',
                    fontSize: '12px',
                    fontWeight: 500,
                    background: '#2AB57D'
                  }}
                >
                  +3.45%
                </span>
                <span className="text-slate-500 font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '13.01px' }}>
                  Since last week
                </span>
              </div>
            </div>
            <div className="h-12 w-24">
              <img src={chart} alt="Investment Chart" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* Profit Ratio */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="text-slate-400 text-sm mb-2">Profit Ratio</div>
              <div className="text-white text-2xl font-semibold mb-3" style={{ fontFamily: 'IBM Plex Sans' }}>
                12.57%
              </div>
              <div className="flex items-center gap-2">
                <span
                  className="text-white font-medium px-2 py-1 rounded"
                  style={{
                    fontFamily: 'IBM Plex Sans',
                    fontSize: '12px',
                    fontWeight: 500,
                    background: '#2AB57D'
                  }}
                >
                  +3.43%
                </span>
                <span className="text-slate-500 font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '13.01px' }}>
                  Since last week
                </span>
              </div>
            </div>
            <div className="h-12 w-24">
              <img src={chart} alt="Profit Chart" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>
      </div>


      <div className="min-h-screen  text-white p-3">
        <div className="flex gap-3">
          <div className="flex-1 space-y-3">
            <div className="bg-[#0B1739] rounded-xl p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-sm font-semibold">Transaction Notifications</h2>
                <button className="text-purple-500 hover:text-purple-400 text-[10px]">View All</button>
              </div>

              <div className="space-y-2">
                {notifications.map((notif) => (
                  <div key={notif.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`${notif.bgColor} w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                        {notif.icon}
                      </div>
                      <div>
                        <p className="text-white text-xs">
                          {notif.title} {notif.action && <span className="text-gray-400">{notif.action}</span>} {notif.amount && <span className="text-white">{notif.amount}</span>}
                        </p>
                        <p className="text-purple-400 text-[10px]">{notif.date}</p>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      {notif.buttons.map((btn, idx) => (
                        <button
                          key={idx}
                          className={`px-3 py-1 rounded-md text-[10px] font-medium ${btn === 'Accept' || btn === 'Resend'
                              ? 'bg-purple-600 hover:bg-purple-700 text-white'
                              : 'bg-transparent border border-purple-600 text-purple-400 hover:bg-purple-900/30'
                            }`}
                        >
                          {btn}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>





          <div className="flex gap-3" style={{ fontFamily: 'IBM Plex Sans', fontSize: '12px', fontWeight: 400 }}>
              <div className="flex-1 bg-[#0B1739] rounded-xl p-3">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-base font-semibold">Transactions</h2>
                  <div className="flex gap-2 text-xs">
                    <button className={`${activeTab === 'All' ? 'text-purple-500 border-b border-purple-500' : 'text-gray-400'} pb-0.5`} onClick={() => setActiveTab('All')}>All</button>
                    <button className={`${activeTab === 'Sell' ? 'text-purple-500 border-b border-purple-500' : 'text-gray-400'} pb-0.5`} onClick={() => setActiveTab('Sell')}>Sell</button>
                    <button className={`${activeTab === 'Buy' ? 'text-purple-500 border-b border-purple-500' : 'text-gray-400'} pb-0.5`} onClick={() => setActiveTab('Buy')}>Buy</button>
                  </div>
                </div>

                <div className="space-y-2">
                  {transactions.map((tx, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs">
                      <div>
                        <p className="text-white font-medium">{tx.type}</p>
                        <p className="text-gray-400 text-[11px]">{tx.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-white font-medium">{tx.amount}</p>
                        <p className="text-gray-400 text-[11px]">{tx.label}</p>
                      </div>
                      <div className={`${tx.color} font-medium text-right`}>
                        <p>{tx.price}</p>
                        <p className="text-gray-400 text-[11px]">Amount</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex-1 bg-[#0B1739] rounded-xl p-3">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-base font-semibold">Invested Overview</h2>
                  <button className="bg-[#0B1739] border border-gray-700 text-white px-2 py-1 rounded-md text-xs flex items-center gap-1">
                    Today
                    <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-3">
                  {investedOverview.map((item, idx) => (
                    <div key={idx} className="relative">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className={`${item.bgColor} w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                            {item.icon}
                          </div>
                          <div>
                            <p className="text-white font-medium text-xs">{item.date}</p>
                            <p className="text-gray-400 text-[10px]">{item.hash}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`${item.amountColor} font-medium text-xs`}>{item.amount}</p>
                          <p className="text-gray-400 text-[11px]">{item.price}</p>
                        </div>
                      </div>
                      {idx < investedOverview.length - 1 && (
                        <div className="absolute left-4 top-10 w-0.5 h-3 border-l border-dashed border-gray-600"></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>












          <div className="w-[380px] space-y-3">
            <div className="bg-[#0B1739] rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <TrendingUp className="w-3 h-3 text-gray-400" />
                <p className="text-gray-400 text-[10px]">Total profit</p>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-xl font-bold">$144.6K</h2>
                <span className="bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded text-[10px]">+2.95%</span>
              </div>

              <div className="h-20 flex items-end justify-between gap-0.5 mb-1.5">
                {barData.map((height, idx) => (
                  <div
                    key={idx}
                    className="flex-1 rounded-t"
                    style={{
                      height: `${height}%`,
                      background: idx % 3 === 0 ? '#8B5CF6' : idx % 3 === 1 ? '#6366F1' : '#3B82F6'
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[9px] text-gray-500 mb-2">
                <span>12 AM</span>
                <span>4 AM</span>
                <span>4 PM</span>
                <span>11 PM</span>
              </div>

              <div className="flex justify-between items-center text-[10px]">
                <span className="text-gray-400">Last 12 months</span>
                <button className="text-purple-500 hover:text-purple-400">View report</button>
              </div>
            </div>

            <div className="bg-[#0B1739] rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                <p className="text-gray-400 text-[10px]">Total Traded Assets</p>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-xl font-bold">23</h2>
                <span className="bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded text-[10px]">+2.95%</span>
              </div>

              <svg className="w-full h-20 mb-1.5" viewBox="0 0 500 130">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d={`M 0,${130 - lineData[0].y / 4} ${lineData.map((d, i) => `L ${(i * 500) / lineData.length},${130 - d.y / 4}`).join(' ')}`}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                />
                <path
                  d={`M 0,${130 - lineData[0].y / 4} ${lineData.map((d, i) => `L ${(i * 500) / lineData.length},${130 - d.y / 4}`).join(' ')} L 500,130 L 0,130 Z`}
                  fill="url(#lineGradient)"
                />
              </svg>
              <div className="flex justify-between text-[9px] text-gray-500 mb-2">
                <span>12 AM</span>
                <span>8 AM</span>
                <span>4 PM</span>
                <span>11 PM</span>
              </div>

              <div className="flex justify-between items-center text-[10px]">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  <span className="text-gray-400">Live</span>
                  <span className="text-gray-400">Available Assets</span>
                </div>
                <button className="text-purple-500 hover:text-purple-400">View Assets</button>
              </div>
            </div>

            <div className="bg-[#0B1739] rounded-xl p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-sm font-semibold">Profits By Investments</h2>
                <div className="flex items-center gap-1.5 text-[10px] text-gray-400">
                  <span>Sort By:</span>
                  <span className="text-white">HH</span>
                </div>
              </div>

              <div className="space-y-2">
                {profitsData.map((item, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-gray-400 text-[10px]">{item.name}</span>
                      <span className="text-white text-[10px]">{item.percentage}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-1">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-500 h-1 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[#0B1739] rounded-xl p-3">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-sm font-semibold">Activity</h2>
                <button className="bg-[#0B1739] border border-gray-700 text-white px-2 py-1 rounded-md text-[10px] flex items-center gap-1">
                  Today
                  <svg className="w-2.5 h-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              <div className="space-y-2">
                {activities.map((activity, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`${activity.bgColor} w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                        {activity.icon}
                      </div>
                      <div>
                        <p className="text-white font-medium text-xs">{activity.name}</p>
                        <p className="text-gray-400 text-[10px]">{activity.type}</p>
                      </div>
                    </div>
                    <span className={`${activity.color} font-medium text-xs`}>{activity.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>





























    </div>
  )
}
