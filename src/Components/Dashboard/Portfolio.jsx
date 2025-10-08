import React, { useState } from 'react';
import { TrendingUp, TrendingDown, MoreVertical, Copy, ArrowUpDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import chart from "../Dashboard/Image/chart1.png";
import eth from "../Dashboard/Image/ETH.png";
import usdt from "../Dashboard/Image/USDT.png";
import btcIcon from '../Dashboard/Image/BTC.png';
import ethIcon from '../Dashboard/Image/ETH.png';
import usdtIcon from '../Dashboard/Image/USDT.png';
import sol from "../Dashboard/Image/SOL.png"

export default function Portfolio() {
  const [selectedTab, setSelectedTab] = useState('Popular');
  const [selectedPeriod, setSelectedPeriod] = useState('12 months');

  const getChartData = () => {
    switch (selectedPeriod) {
      case '24 hours':
        return [
          { month: '00:00', value: 850 },
          { month: '02:00', value: 845 },
          { month: '04:00', value: 860 },
          { month: '06:00', value: 855 },
          { month: '08:00', value: 875 },
          { month: '10:00', value: 890 },
          { month: '12:00', value: 885 },
          { month: '14:00', value: 895 },
          { month: '16:00', value: 910 },
          { month: '18:00', value: 905 },
          { month: '20:00', value: 920 },
          { month: '22:00', value: 915 }
        ];
      case '7 days':
        return [
          { month: 'Mon', value: 780 },
          { month: 'Tue', value: 810 },
          { month: 'Wed', value: 795 },
          { month: 'Thu', value: 850 },
          { month: 'Fri', value: 880 },
          { month: 'Sat', value: 900 },
          { month: 'Sun', value: 920 }
        ];
      case '30 days':
        return [
          { month: 'Week 1', value: 650 },
          { month: 'Week 2', value: 720 },
          { month: 'Week 3', value: 780 },
          { month: 'Week 4', value: 850 },
          { month: 'Week 5', value: 920 }
        ];
      case '3 months':
        return [
          { month: 'Aug', value: 580 },
          { month: 'Sep', value: 680 },
          { month: 'Oct', value: 920 }
        ];
      case '12 months':
      default:
        return [
          { month: 'Jan', value: 420 },
          { month: 'Feb', value: 480 },
          { month: 'Mar', value: 450 },
          { month: 'Apr', value: 520 },
          { month: 'May', value: 580 },
          { month: 'Jun', value: 650 },
          { month: 'Jul', value: 720 },
          { month: 'Aug', value: 690 },
          { month: 'Sep', value: 760 },
          { month: 'Oct', value: 850 },
          { month: 'Nov', value: 880 },
          { month: 'Dec', value: 920 }
        ];
    }
  };

  const chartData = getChartData();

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
    <div
      className="p-8 min-h-screen text-white"
      style={{
        background: `linear-gradient(163.5deg, #11073a 1.15%, #0d0622 50%, #120738 100%)`
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Portfolio</h1>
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





















      {/* Main Layout - Two Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Holdings Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {holdings.map((holding, idx) => (
              <div key={idx} className="bg-slate-900 rounded-2xl p-6 relative">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <img
                      src={holding.icon}
                      alt={holding.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <span className="font-medium">{holding.name}</span>
                  </div>
                  <button className="text-slate-400 hover:text-white">
                    <MoreVertical size={20} />
                  </button>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold">
                    {holding.amount} <span className="text-slate-400 text-xl">{holding.symbol}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">${holding.value}</span>
                    <span className="text-green-500 flex items-center gap-1">
                      <TrendingUp size={16} />
                      {holding.change}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Growth Chart */}
          <div className="bg-slate-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Growth</h2>
              <button className="px-4 py-2 bg-slate-800 rounded-lg text-sm hover:bg-slate-700">
                View report
              </button>
            </div>
            <div className="flex gap-2 mb-8 overflow-x-auto">
              {periods.map((period) => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors ${selectedPeriod === period
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-400 hover:text-white'
                    }`}
                >
                  {period}
                </button>
              ))}
            </div>
            <div className="h-64 relative">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#334155' }}
                  />
                  <YAxis
                    stroke="#64748b"
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    axisLine={{ stroke: '#334155' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #334155',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#a855f7"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorValue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Market Table */}
          <div className="bg-slate-900 rounded-2xl p-6">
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
        </div>





        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Total Balance */}
          <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6">
            <h3 className="text-lg mb-2">Total balance</h3>
            <div className="text-4xl font-bold mb-6">$ 100,000.00</div>
            <div className="bg-purple-500/30 rounded-xl p-4">
              <div className="text-sm mb-1">User 107</div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-mono">0xbgdj0020034mmdks_919020</span>
                <button className="hover:bg-purple-400/30 p-1 rounded">
                  <Copy size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Your Wallet */}
          <div className="bg-slate-900 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Your Wallet</h3>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-sm text-slate-400 hover:text-white">Buy</button>
                <button className="px-3 py-1 text-sm text-slate-400 hover:text-white">Sell</button>
                <button className="px-3 py-1 text-sm bg-purple-600 rounded-lg hover:bg-purple-700">
                  Exchange
                </button>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="text-sm text-slate-400 mb-2">You Pay</div>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold">2</div>
                  <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-2 rounded-lg">
                    <img src={eth} alt="ETH" className="w-6 h-6" />
                    <span>ETH</span>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <button className="w-10 h-10 bg-slate-950 rounded-full flex items-center justify-center hover:bg-slate-900">
                  <ArrowUpDown size={20} />
                </button>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="text-sm text-slate-400 mb-2">You Get</div>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold">8022.22</div>
                  <div className="flex items-center gap-2 bg-slate-700/50 px-3 py-2 rounded-lg">
                    <img src={usdt} alt="USDT" className="w-6 h-6" />
                    <span>USDT</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-400 pt-4">
                <span>1USDT = 0.00023 ETH</span>
                <button className="hover:text-white">▼</button>
              </div>
              <button className="w-full py-3 bg-purple-600 rounded-xl font-medium hover:bg-purple-700">
                Connect Wallet
              </button>
            </div>
          </div>






          {/* Activity */}
          <div className="bg-slate-900 rounded-2xl p-6">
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
    </div>
  );
}