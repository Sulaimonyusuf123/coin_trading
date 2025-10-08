import React, { useState } from 'react'
import chart from "../Dashboard/Image/chart1.png";
import { Clock, Copy, Check } from 'lucide-react';
import qr from "../Dashboard/Image/qr.png"
import icon from "../Dashboard/Image/icons.png"
import { TrendingUp } from "lucide-react";
import { Bitcoin, DollarSign } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import world from "../Dashboard/Image/world.png";
import googleImg from '../Dashboard/Image/google.png';
import latest1 from '../Dashboard/Image/latest1.png';
import latest2 from '../Dashboard/Image/latest2.png';
import latest3 from '../Dashboard/Image/latest3.png';
import latest4 from '../Dashboard/Image/latest4.png';
import latest5 from '../Dashboard/Image/latest5.png';






const data = [
  { name: "Jan", profit: 100, investment: 80 },
  { name: "Feb", profit: 120, investment: 90 },
  { name: "Mar", profit: 150, investment: 110 },
  { name: "Apr", profit: 130, investment: 100 },
  { name: "May", profit: 170, investment: 140 },
  { name: "Jun", profit: 200, investment: 160 },
  { name: "Jul", profit: 220, investment: 180 },
  { name: "Aug", profit: 210, investment: 170 },
  { name: "Sep", profit: 230, investment: 190 },
  { name: "Oct", profit: 240, investment: 200 },
  { name: "Nov", profit: 250, investment: 210 },
  { name: "Dec", profit: 260, investment: 220 },
];


const assetsData = [
  { time: '12 AM', value: 60 },
  { time: '1 AM', value: 55 },
  { time: '2 AM', value: 50 },
  { time: '3 AM', value: 45 },
  { time: '4 AM', value: 40 },
  { time: '5 AM', value: 35 },
  { time: '6 AM', value: 30 },
  { time: '7 AM', value: 28 },
  { time: '8 AM', value: 30 },
  { time: '9 AM', value: 35 },
  { time: '10 AM', value: 40 },
  { time: '11 AM', value: 38 },
  { time: '12 PM', value: 42 },
  { time: '1 PM', value: 45 },
  { time: '2 PM', value: 50 },
  { time: '3 PM', value: 55 },
  { time: '4 PM', value: 65 },
  { time: '5 PM', value: 60 },
  { time: '6 PM', value: 55 },
  { time: '7 PM', value: 52 },
  { time: '8 PM', value: 50 },
  { time: '9 PM', value: 48 },
  { time: '10 PM', value: 45 },
  { time: '11 PM', value: 50 },
];






const transactions = [
  { type: 'Buy', coin: 'BTC', date: '14 Mar, 2021', value: '0.016 BTC', amount: '$125.20', isPositive: true },
  { type: 'Sell', coin: 'ETH', date: '15 Mar, 2021', value: '0.56 ETH', amount: '$112.34', isPositive: false },
  { type: 'Buy', coin: 'LTC', date: '16 Mar, 2021', value: '1.88 LTC', amount: '$94.22', isPositive: true },
  { type: 'Buy', coin: 'ETH', date: '17 Mar, 2021', value: '0.42 ETH', amount: '$84.32', isPositive: true },
  { type: 'Sell', coin: 'BTC', date: '18 Mar, 2021', value: '0.018 BTC', amount: '$145.80', isPositive: false },
  { type: 'Buy', coin: 'BTC', date: '19 Mar, 2021', value: '0.016 BTC', amount: '$125.20', isPositive: true },
];

const investments = [
  { coin: 'BTC', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', change: '+0.5 BTC', amount: '$178.53', isPositive: true },
  { coin: 'ETH', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', change: '-20.5 ETH', amount: '$3541.45', isPositive: false },
  { coin: 'BTC', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', change: '+0.5 BTC', amount: '$5791.45', isPositive: true },
  { coin: 'LTC', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', change: '-1.5 LTC', amount: '$5791.45', isPositive: false },
  { coin: 'BTC', date: '24/05/2021, 18:24:56', hash: '0xb77ad0099e21d4fca87fa4ca92dda1a40af9e0', change: '+0.5 BTC', amount: '$5791.45', isPositive: true },
];




















export const Wallet = () => {

  const [activeTab, setActiveTab] = useState('buy');
  const [amount, setAmount] = useState('0.00121255');
  const [price, setPrice] = useState('1,000.00');
  const [total, setTotal] = useState('1,005.00');
  const [currentCard, setCurrentCard] = useState('trading'); // 'trading', 'awaiting', 'deposit'
  const [copied, setCopied] = useState(false);

  const handleBuyCoin = () => {
    setCurrentCard('deposit');
  };

  const handleConfirmDeposit = () => {
    setCurrentCard('awaiting');
  };

  const handleStartTrading = () => {
    setCurrentCard('trading');
  };

  const handleCopyAddress = () => {
    navigator.clipboard.writeText('Was2r4c@355t8gbcjfkw19#bYdsshrQwa');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };


  const getCoinIcon = (coin) => {
    const colors = {
      BTC: 'bg-orange-500',
      ETH: 'bg-blue-400',
      LTC: 'bg-blue-300'
    };
    return colors[coin] || 'bg-gray-500';
  };



  const newsList = [
    {
      image: latest1,
      title: 'South Africa hammer inCloudflare to issue its own stablecoin in anticipation of agentic e-commerce.',
      date: '14 Sep 2025',
      category: 'Cryptocurrency'
    },
    {
      image: latest2,
      title: 'Strive (Bitcoin firm) to acquire Semler in $1.34B all-stock deal, boosting its BTC holdings',
      date: '14 Sep 2025',
      category: 'Cryptocurrency'
    },
    {
      image: latest3,
      title: 'Tether plans to launch a regulated U.S. stablecoin "USAT" under new legislation',
      date: '14 Sep 2025',
      category: 'Cryptocurrency'
    },
    {
      image: latest4,
      title: 'Memecoins enter traditional markets: Dogecoin ETF launched on U.S. stock exchanges',
      date: '14 Sep 2025',
      category: 'Cryptocurrency'
    },
    {
      image: latest5,
      title: 'Crypto thefts in 2025 exceed $2.17 billion; major exchange breaches raise red flags',
      date: '14 Sep 2025',
      category: 'Cryptocurrency'
    }
  ];






  return (
    <div
      className="p-8 min-h-screen"
      style={{
        background: `linear-gradient(163.5deg, #11073a 1.15%, #0d0622 50%, #120738 100%)`
      }}
    >
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-white">Wallet</h1>
        <div className="flex items-center gap-3">
          <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-400 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
            Deposit
          </button>
          <button className="bg-transparent border-2 border-slate-600 hover:border-slate-500 text-white font-semibold px-6 py-2.5 rounded-lg transition-all">
            Invest Now
          </button>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* My Wallet */}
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
            {/* Mini Chart - positioned to the right, aligned with top */}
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
            {/* Mini Chart - positioned to the right */}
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
            {/* Mini Chart - positioned to the right */}
            <div className="h-12 w-24">
              <img src={chart} alt="Investment Chart" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>

        {/* Profit Ration */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-xl p-6">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="text-slate-400 text-sm mb-2">Profit Ration</div>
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
            {/* Mini Chart - positioned to the right */}
            <div className="h-12 w-24">
              <img src={chart} alt="Profit Chart" className="w-full h-full object-contain" />
            </div>
          </div>
        </div>


      </div>





      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto items-start">
        {/* Trading Card */}
        <div className="w-full">
          <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 h-full">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-white text-xl font-semibold">Trading</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('buy')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'buy'
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-400 hover:text-white'
                    }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setActiveTab('sell')}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === 'sell'
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-400 hover:text-white'
                    }`}
                >
                  Sell
                </button>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-white text-base">Buy Coins</h3>
                <div className="text-slate-400 text-sm">
                  Bal: <span className="text-white">$4335.23</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="mb-4">
                <label className="text-slate-400 text-sm mb-2 block">Payment method :</label>
                <select className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500">
                  <option>BTC</option>
                  <option>ETH</option>
                  <option>LTC</option>
                </select>
              </div>

              {/* Add Amount */}
              <div className="mb-4">
                <label className="text-slate-400 text-sm mb-2 block">Add Amount :</label>
                <div className="flex gap-2 mb-3">
                  <div className="flex items-center bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 flex-1">
                    <span className="text-slate-500 text-sm mr-2">Amount</span>
                    <select className="bg-transparent border-none text-white text-sm focus:outline-none mr-2">
                      <option>BTC</option>
                      <option>ETH</option>
                    </select>
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-transparent text-white flex-1 focus:outline-none text-right"
                    />
                  </div>
                </div>

                {/* Price */}
                <div className="flex gap-2 mb-3">
                  <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 flex items-center w-20">
                    <span className="text-slate-400 text-sm">Price</span>
                  </div>
                  <div className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 flex items-center">
                    <span className="text-slate-500 mr-2">$</span>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="bg-transparent text-white flex-1 focus:outline-none"
                    />
                  </div>
                  {/* <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 flex items-center w-12 justify-center">
              <span className="text-slate-400">$</span>
            </div> */}
                </div>

                {/* Total */}
                <div className="flex gap-2">
                  <div className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 flex items-center w-20">
                    <span className="text-slate-400 text-sm">Total</span>
                  </div>
                  <div className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 flex items-center">
                    <span className="text-slate-500 mr-2">$</span>
                    <input
                      type="text"
                      value={total}
                      onChange={(e) => setTotal(e.target.value)}
                      className="bg-transparent text-white flex-1 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Buy Button */}
              <button
                onClick={handleBuyCoin}
                className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg transition-colors mt-6"
              >
                Buy Coin
              </button>
            </div>
          </div>
        </div>

        {/* Make Deposit Card */}
        <div className="w-full">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-6 h-full">
            <h2 className="text-white text-lg font-semibold mb-6">Make Deposit</h2>

            {/* Payment Method */}
            <div className="mb-4">
              <label className="text-slate-300 text-sm mb-2 block">Payment method :</label>
              <select className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none">
                <option>BTC</option>
                <option>ETH</option>
                <option>LTC</option>
              </select>
            </div>

            {/* Total */}
            <div className="mb-4">
              <input
                type="text"
                value="$1,005.00"
                readOnly
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 focus:outline-none"
              />
            </div>

            {/* Deposit Address */}
            <div className="mb-6 flex items-center bg-slate-800 border border-slate-700 rounded-lg px-4 py-3">
              <input
                type="text"
                value="Was2r4c@355!8gbcjfkw19#bYdsshrQwa"
                readOnly
                className="bg-transparent text-slate-200 flex-1 text-sm focus:outline-none"
              />
              <button
                onClick={handleCopyAddress}
                className="text-slate-400 hover:text-white transition-colors"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>

            {/* QR Code and Notes Side by Side */}
            <div className="mb-6 flex gap-4">
              <div className="bg-white p-3 rounded flex items-center justify-center flex-shrink-0">
                <img src={qr} alt="QR Code" className="w-24 h-24" />
              </div>
              <div className="flex-1">
                <p className="text-slate-400 text-xs mb-3">
                  Or Scan code for Payment address
                </p>
                <div>
                  <p className="text-rose-500 text-sm font-semibold mb-2">Note:</p>
                  <ol className="text-slate-300 text-xs space-y-1 list-decimal list-inside">
                    <li>Confirm wallet address before sending token</li>
                    <li>Confirm token amount before sending</li>
                    <li>Assets will appear on your dashboard 5mins after deposit confirmation</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Confirm Button */}
            <button
              onClick={handleConfirmDeposit}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg transition-colors"
            >
              Confirm Deposit
            </button>
          </div>
        </div>

        {/* Awaiting Confirmation Card */}
        <div className="w-full">
          <div className="bg-slate-700 rounded-2xl p-6 h-full">
            <h2 className="text-white text-xl font-semibold mb-12">Confirm Deposit</h2>

            {/* Circle with Image */}
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative mb-8">
                <div className="">
                  <img src={icon} alt="icon" className="w-64 h-16 object-contain" />
                </div>
              </div>

              <h3 className="text-white text-2xl font-semibold mb-12">
                Awaiting Confirmation
              </h3>

              <button
                onClick={handleStartTrading}
                className="bg-emerald-400 hover:bg-emerald-500 text-white font-medium py-3 px-8 rounded-lg transition-colors"
              >
                Start Trading
              </button>
            </div>
          </div>
        </div>


      </div>



      <div className="min-h-screen  p-8">
        <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 flex">
          {/* Card 1 - Available Balance */}
          <div className="flex-1 bg-slate-950 rounded-2xl p-6 border border-slate-800">
            <div className="mb-6">
              <h3 className="text-slate-400 text-sm mb-2">Available Balance</h3>
              <div className="flex items-baseline gap-3">
                <span className="text-white text-4xl font-bold">$240.8K</span>
                <span className="text-emerald-400 text-sm font-semibold bg-emerald-400/10 px-2 py-1 rounded">+2.95%</span>
              </div>
            </div>

            {/* Chart Area */}
            <div className="relative h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data}>
                  <XAxis dataKey="name" stroke="#64748b" />
                  <YAxis stroke="#64748b" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1e293b",
                      border: "1px solid #334155",
                      borderRadius: "0.5rem",
                      color: "#fff",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="profit"
                    stroke="#a855f7"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="investment"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="flex gap-6 mt-6 items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-slate-400 text-sm">Profit</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-500"></div>
                <span className="text-slate-400 text-sm">Investment</span>
              </div>
              <div className="flex items-center gap-2 ml-auto">
                <div className="w-3 h-3 rounded-sm bg-slate-600"></div>
                <span className="text-slate-400 text-sm">Jan 2025 - Dec 2025</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Total Profit & Assets */}
          <div className="flex-1 bg-slate-950 rounded-2xl p-6 border border-slate-800">
            {/* Total Profit Section */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-slate-400" />
                <h3 className="text-slate-400 text-sm">Total profit</h3>
              </div>
              <div className="flex items-baseline gap-3">
                <span className="text-white text-4xl font-bold">$144.6K</span>
                <span className="text-emerald-400 text-sm font-semibold bg-emerald-400/10 px-2 py-1 rounded">+2.95%</span>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="mb-6">
              <div className="flex items-end justify-between h-32 gap-1">
                {Array.from({ length: 24 }).map((_, i) => {
                  const heights = [60, 80, 70, 75, 85, 65, 90, 70, 80, 85, 75, 95, 70, 85, 80, 90, 75, 95, 80, 85, 90, 80, 95, 85];
                  const colors = i % 2 === 0 ? 'bg-purple-500' : 'bg-cyan-500';
                  return (
                    <div
                      key={i}
                      className={`flex-1 ${colors} rounded-t`}
                      style={{ height: `${heights[i]}%` }}
                    ></div>
                  );
                })}
              </div>
              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>12 AM</span>
                <span>8 AM</span>
                <span>4 PM</span>
                <span>11 PM</span>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <span className="text-slate-400 text-sm">Last 12 months</span>
              <button className="text-purple-400 text-sm hover:text-purple-300">View report</button>
            </div>







            {/* Total Traded Assets Section */}
            <div className="border-t border-slate-800 pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-slate-500"></div>
                <h3 className="text-slate-400 text-sm">Total Traded Assets</h3>
              </div>
              <div className="flex items-baseline gap-3 mb-4">
                <span className="text-white text-4xl font-bold">23</span>
                <span className="text-emerald-400 text-sm font-semibold bg-emerald-400/10 px-2 py-1 rounded">+2.95%</span>
              </div>

              {/* Line Chart */}
              <div className="h-24">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={assetsData}>
                    <XAxis
                      dataKey="time"
                      stroke="#64748b"
                      tick={{ fill: '#64748b', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis hide />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="#a855f7"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                  <span className="text-slate-400 text-sm">Live</span>
                  <span className="text-slate-300 text-sm ml-2">Available Assets</span>
                </div>
                <button className="text-purple-400 text-sm hover:text-purple-300">View Assets</button>
              </div>
            </div>




          </div>






          <div className="flex-1 bg-slate-950 rounded-2xl p-6 border border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white text-lg font-semibold">Sales by Locations</h3>
              <span className="text-slate-400 text-sm">
                Sort By: <span className="text-white">World</span>
              </span>
            </div>

            {/* World Map with markers */}
            <div className="relative h-48 mb-8 bg-slate-900 rounded-lg overflow-hidden">
              {/* World image */}
              <img
                src={world}
                alt="World Map"
                className="w-full h-full object-cover opacity-70"
              />

              {/* Location markers */}
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              <div className="absolute top-1/3 left-1/2 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
              <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
            </div>

            {/* Country Progress Bars */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300 text-sm">USA</span>
                  <span className="text-white text-sm font-semibold">75%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: "75%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300 text-sm">Russia</span>
                  <span className="text-white text-sm font-semibold">55%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: "55%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300 text-sm">Australia</span>
                  <span className="text-white text-sm font-semibold">85%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: "85%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>


        </div>
      </div>



      <div className=" p-8">
        <h1 className="text-white text-3xl font-bold mb-6">Latest Cryptocurrency News and Updates</h1>

        <div className="flex gap-6">
          {/* Card 1 - Google Featured Article */}
          <div className="flex-1 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden">
            <div className="relative h-[320px]">
              <img
                src={googleImg}
                alt="Google Building"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-red-600 text-white text-xs font-bold px-3 py-1 rounded">Latest</span>
              </div>
            </div>
            <div className="p-6">
              <div className="text-purple-400 text-sm mb-2">Cryptocurrency - 14 Sep 2025</div>
              <h2 className="text-white text-xl font-bold mb-3">
                Google launches "Agent Payments Protocol (AP2)" to power autonomous AI-driven crypto payments
              </h2>
              <p className="text-slate-300 text-sm">
                Alphabet (Google) unveiled a new protocol that enables AI agents to initiate payments using cryptographically signed "mandates". It supports credit/debit cards, stablecoins, and real-time bank transfers. The move is framed as a push toward seamless AI-powered commerce and could accelerate mainstream crypto adoption.
              </p>
            </div>
          </div>

          {/* Card 2 - News List (Center) */}
          <div className="flex-1 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
            <div className="space-y-4">
              {newsList.map((news, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 hover:bg-slate-700/30 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="w-16 h-16 bg-slate-700 rounded-lg flex-shrink-0 overflow-hidden">
                    <img src={news.image} alt={news.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="text-slate-400 text-xs mb-1">
                      {news.category} - {news.date}
                    </div>
                    <h3 className="text-white text-sm font-medium leading-snug">
                      {news.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 - Sales by Locations */}
          <div className="flex-1 bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white text-lg font-semibold">Sales by Locations</h3>
              <span className="text-slate-400 text-sm">
                Sort By: <span className="text-white">World</span>
              </span>
            </div>

            {/* World Map */}
            <div className="relative h-48 mb-8 rounded-lg overflow-hidden">
              <img
                src={world}
                alt="World Map"
                className="w-full h-full object-cover opacity-70"
              />

              {/* Location markers */}
              <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-purple-500 rounded-full animate-pulse shadow-lg shadow-purple-500/50"></div>
              <div className="absolute top-1/3 left-1/2 w-3 h-3 bg-purple-500 rounded-full animate-pulse shadow-lg shadow-purple-500/50" style={{ animationDelay: '0.3s' }}></div>
              <div className="absolute bottom-1/3 left-1/3 w-3 h-3 bg-purple-500 rounded-full animate-pulse shadow-lg shadow-purple-500/50" style={{ animationDelay: '0.6s' }}></div>
            </div>

            {/* Country Progress Bars */}
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300 text-sm">USA</span>
                  <span className="text-white text-sm font-semibold">75%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: "75%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300 text-sm">Russia</span>
                  <span className="text-white text-sm font-semibold">55%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: "55%" }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-slate-300 text-sm">Australia</span>
                  <span className="text-white text-sm font-semibold">85%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full"
                    style={{ width: "85%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>













    </div>
  )
}