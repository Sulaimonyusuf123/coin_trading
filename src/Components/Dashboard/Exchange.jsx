import React, { useState } from 'react';
import { Search, X, Star, TrendingUp, ArrowUpRight, Copy, ChevronDown, ArrowRightLeft } from 'lucide-react';
import ethIcon from '../Dashboard/Image/ETH.png';
import pieIcon from '../Dashboard/Image/pie.png';
import chartIcon from "../Dashboard/Image/chart1.png";
import eth from "../Dashboard/Image/ETH.png";
import usdt from "../Dashboard/Image/USDT.png";
import btcIcon from '../Dashboard/Image/BTC.png';

import usdtIcon from '../Dashboard/Image/USDT.png';
import sol from "../Dashboard/Image/SOL.png"

export default function CryptoExchange() {
  const [selectedTab, setSelectedTab] = useState('USDT');
  const [filterTab, setFilterTab] = useState('All');

  const cryptoPairs = [
    { name: 'BTC/USDT', fullName: 'Bitcoin', price: '$60,423.71', change: '-9.88%', favorite: false },
    { name: 'ETH/USDT', fullName: 'Ethereum', price: '$2,531.76', change: '+5.88%', favorite: true },
    { name: 'BNB/USDT', fullName: 'BNB', price: '$593.45', change: '+8.88%', favorite: false },
    { name: 'TRX/USDT', fullName: 'Tron', price: '$0.1637', change: '+6.88%', favorite: true },
    { name: 'ETC/USDT', fullName: 'Ethereum Classic', price: '$18.42', change: '-2.88%', favorite: false },
    { name: 'LTC/USDT', fullName: 'Litecoin', price: '$70.90', change: '+9.88%', favorite: true },
  ];

  const trendingSectors = [
    { name: 'Memes', change: '+8.88%' },
    { name: 'AI', change: '+8.88%' },
    { name: 'Gaming (GameFi)', change: '+8.88%' },
    { name: 'RWA', change: '+8.88%' },

  ];






  const holdings = [
    { name: 'Ethereum', symbol: 'ETH', amount: 0.14, value: 245, change: 100, icon: ethIcon },
    { name: 'BTC', symbol: 'BTC', amount: 0.14, value: 245, change: 100, icon: btcIcon },
    { name: 'USDT', symbol: 'USDT', amount: 0.14, value: 245, change: 100, icon: usdtIcon }
  ];

  const marketCoins = [
    { name: 'ETH', fullName: 'Ethereum', price: 525, subPrice: '900.3', change: 0.29, positive: true, icon: ethIcon },
    { name: 'BTC', fullName: 'Bitcoin', price: 525, subPrice: '900.3', change: 0.29, positive: true, icon: btcIcon },
    { name: 'SOL', fullName: 'Solana', price: 525, subPrice: '900.3', change: -0.29, positive: false, icon: sol },
    { name: 'USDT', fullName: 'USDT', price: 525, subPrice: '900.3', change: -0.29, positive: false, icon: usdtIcon },
    { name: 'CloudWatch', fullName: 'cloudwatch.app', price: 525, subPrice: '900.3', change: -0.29, positive: false, icon: usdtIcon }
  ];


  const activities = [
    { coin: 'BTC', type: 'Sell', amount: 245, icon: btcIcon, positive: false },
    { coin: 'ETH', type: 'Buy', amount: 245, icon: ethIcon, positive: true },
    { coin: 'USDT', type: 'Sell', amount: 245, icon: usdtIcon, positive: false },
    { coin: 'SOL', type: 'Buy', amount: 245, icon: sol, positive: true },
    { coin: 'BTC', type: 'Buy', amount: 245, icon: btcIcon, positive: true }
  ];

  const tabs = ['Holding', 'Popular', 'New listed', 'Favourite', 'Top price increase', 'Weight 24h'];
  const periods = ['12 months', '3 months', '30 days', '7 days', '24 hours'];

  return (
    <div className="p-8 min-h-screen text-white" style={{
      background: `linear-gradient(163.5deg, #11073a 1.15%, #0d0622 50%, #120738 100%)`
    }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Exchange</h1>
        <div className="flex items-center gap-3">
          <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
            Deposit
          </button>
          <button className="bg-transparent border-2 border-slate-600 hover:border-slate-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
            Invest Now
          </button>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Left Column - Stacked Cards */}
        <div className="flex flex-col gap-6" style={{ minHeight: '788px' }}>
          {/* Total Balance Card */}
          <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 rounded-2xl p-6 shadow-xl">
            <div className="mb-4">
              <p className="text-white/90 text-sm mb-2">Total balance</p>
              <h2 className="text-5xl font-bold text-white">$ 100,000.00</h2>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 mt-6">
              <p className="text-white/90 text-sm mb-1">User 107</p>
              <div className="flex items-center justify-between">
                <p className="text-white/80 text-sm font-mono">0xbgdj0020034mmdks_919020</p>
                <button className="text-white/80 hover:text-white transition-colors">
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Your Wallet Card */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-800 shadow-xl flex-1">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Your Wallet</h3>
              <div className="flex items-center gap-2">
                <button className="text-slate-400 hover:text-white text-sm transition-colors">Buy</button>
                <button className="text-slate-400 hover:text-white text-sm transition-colors">Sell</button>
                <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all">
                  Exchange
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-1">You Pay</p>
                  <p className="text-3xl font-bold text-white">2</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg px-4 py-2">
                  <img src={ethIcon} alt="ETH" className="w-6 h-6 rounded-full" />
                  <span className="text-white font-medium">ETH</span>
                </div>
              </div>

              <div className="flex justify-center">
                <button className="bg-slate-800 hover:bg-slate-700 rounded-full p-3 transition-colors">
                  <ArrowRightLeft className="w-5 h-5 text-white" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm mb-1">You Get</p>
                  <p className="text-3xl font-bold text-white">8022.22</p>
                </div>
                <div className="flex items-center gap-2 bg-slate-800/50 rounded-lg px-4 py-2">
                  <img src={ethIcon} alt="USDT" className="w-6 h-6 rounded-full" />
                  <span className="text-white font-medium">USDT</span>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-800/30 rounded-lg p-3">
                <p className="text-slate-300 text-sm">1USDT = 0.00023 ETH</p>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </div>

              <button className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold py-3 rounded-lg transition-all">
                Connect Wallet
              </button>
            </div>
          </div>
        </div>

        {/* Right Column - Select Crypto Pair (Full Height) */}
        <div className="bg-slate-900/50 backdrop-blur-sm rounded-2xl border border-slate-800 shadow-xl flex flex-col" style={{ height: '787px' }}>
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white">Select Crypto Pair</h2>
            <button className="text-slate-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6 flex-1 flex flex-col">
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search crypto"
                className="w-full bg-slate-800/50 text-white pl-12 pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="flex items-center gap-4 mb-6 border-b border-slate-800">
              {['USDT', 'USDC', 'ETH', 'BTC'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setSelectedTab(tab)}
                  className={`pb-3 px-1 text-sm font-medium transition-colors ${selectedTab === tab
                      ? 'text-purple-500 border-b-2 border-purple-500'
                      : 'text-slate-400 hover:text-white'
                    }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
              {['All', 'Favorites', 'Top Volume', 'New Listing', 'Memecoins'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilterTab(filter)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterTab === filter
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-800/30 text-slate-400 hover:text-white'
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="space-y-2 flex-1 overflow-y-auto pr-2">
              {cryptoPairs.map((pair, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-800/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <button className={`${pair.favorite ? 'text-yellow-500' : 'text-slate-600'} hover:text-yellow-500 transition-colors`}>
                      <Star className="w-5 h-5" fill={pair.favorite ? 'currentColor' : 'none'} />
                    </button>
                    <img src={ethIcon} alt={pair.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="text-white font-medium">{pair.name}</p>
                      <p className="text-slate-400 text-sm">{pair.fullName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-medium">{pair.price}</p>
                    <div className="flex items-center gap-1">
                      <p className={`text-sm ${pair.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                        {pair.change}
                      </p>
                      <TrendingUp className={`w-3 h-3 ${pair.change.startsWith('+') ? 'text-green-500' : 'text-red-500 rotate-180'}`} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row - Three Cards */}
      <div className="flex justify-center">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-[1200px]">
          {/* Market Sentiments */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg p-6 border border-slate-800 shadow-xl" style={{ width: '392px', height: '310px' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '18px', fontWeight: 400 }}>Market Sentiments</h3>
              <button className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                More <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="flex flex-col items-center justify-center h-[220px]">
              <img src={pieIcon} alt="Market Sentiments" className="w-full max-w-[200px]" />
            </div>
          </div>

          {/* Market Data */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg p-6 border border-slate-800 shadow-xl" style={{ width: '392px', height: '310px' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '18px', fontWeight: 400 }}>Market Data</h3>
              <button className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                More <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-slate-400 text-xs mb-2">Current ETH Gas Price</p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <p className="text-xl font-bold text-white">3.011588451</p>
                    <p className="text-slate-500 text-xs">≈ 0.144USD</p>
                  </div>
                  <p className="text-slate-400 text-xs">Gwei</p>
                </div>
                <img src={chartIcon} alt="ETH Gas Price Chart" className="w-24 h-12 object-contain" />
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <p className="text-slate-400 text-xs mb-2">Trading Volume</p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <p className="text-lg font-bold text-white">165.12B USDT</p>
                    <p className="text-red-500 text-xs">-24.71%</p>
                  </div>
                </div>
                <img src={chartIcon} alt="Trading Volume Chart" className="w-24 h-12 object-contain" />
              </div>
            </div>
          </div>

          {/* Trending Sectors */}
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg p-6 border border-slate-800 shadow-xl" style={{ width: '392px', height: '310px' }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-normal" style={{ fontFamily: 'IBM Plex Sans', fontSize: '18px', fontWeight: 400 }}>Trending Sectors</h3>
              <button className="text-slate-400 hover:text-white text-sm transition-colors flex items-center gap-1">
                More <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-slate-500 text-xs mb-3">
                <span>Name</span>
                <span>Avg. Price Change</span>
              </div>
              {trendingSectors.map((sector, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-slate-800/50 last:border-b-0">
                  <span className="text-white text-sm">{sector.name}</span>
                  <div className="flex items-center gap-1 text-green-500">
                    <span className="text-sm">{sector.change}</span>
                    <TrendingUp className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>








      <div className="flex gap-6 mt-12">
        {/* Market Section */}
        <div className="flex-1 bg-slate-900 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-6">
              <h2 className="text-xl font-semibold">Market</h2>
              <span className="text-slate-500">Discover</span>
            </div>
            <button className="px-4 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700 flex items-center gap-2">
              See more
              <span>›</span>
            </button>
          </div>
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${selectedTab === tab
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-400 hover:text-white'
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="space-y-1">
            <div className="grid grid-cols-12 gap-4 text-sm text-slate-500 pb-4">
              <div className="col-span-4 flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded bg-slate-800 border-slate-700" />
                Coin
              </div>
              <div className="col-span-3">Coin Price</div>
              <div className="col-span-3">24h Change</div>
              <div className="col-span-2">Trade</div>
            </div>
            {marketCoins.map((coin, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-4 items-center py-4 hover:bg-slate-800/50 rounded-lg px-2">
                <div className="col-span-4 flex items-center gap-3">
                  <input type="checkbox" className="w-4 h-4 rounded bg-slate-800 border-slate-700" />
                  <img
                    src={coin.icon}
                    alt={coin.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="font-medium">{coin.name}</div>
                    <div className="text-sm text-slate-500">{coin.fullName}</div>
                  </div>
                </div>
                <div className="col-span-3">
                  <div className="font-medium">{coin.price}</div>
                  <div className="text-sm text-slate-500">{coin.subPrice}</div>
                </div>
                <div className="col-span-3">
                  <span className={coin.positive ? 'text-green-500' : 'text-red-500'}>
                    {coin.positive ? '+' : ''}{coin.change}%
                  </span>
                </div>
                <div className="col-span-2">
                  <button className="px-4 py-2 bg-purple-600 rounded-lg text-sm hover:bg-purple-700">
                    Trade
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Activity Section */}
        <div className="w-80 bg-slate-900 rounded-2xl p-6 self-start">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold">Activity</h3>
            <button className="px-3 py-1 text-sm bg-slate-800 rounded-lg hover:bg-slate-700">
              Today ▼
            </button>
          </div>
          <div className="space-y-4">
            {activities.map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={activity.icon}
                    alt={activity.coin}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="font-medium">{activity.coin}</div>
                    <div className="text-sm text-slate-400">{activity.type}</div>
                  </div>
                </div>
                <div className={`font-medium ${activity.positive ? 'text-green-500' : 'text-orange-500'}`}>
                  ${activity.amount}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}