import React, { useState } from 'react';
import {
  User, Shield, TrendingUp, Bell, Key, Smartphone, Lock, Mail,
  Eye, EyeOff, Globe, Volume2, MessageSquare, Settings, CreditCard,
  UserX, UserMinus, Search, Camera, Trash2, Upload, CheckCircle2
} from 'lucide-react';

export default function TradingSettings() {
  const [activeTab, setActiveTab] = useState('personal');
  const [notificationPrefs, setNotificationPrefs] = useState({
    security: true,
    deposit: true,
    trade: true,
    news: false
  });
  const [emailPrefs, setEmailPrefs] = useState({
    promotion: true,
    coinie_learn: false,
    coinie_insights: false,
    coinie_rewards: false
  });
  const [tradingPrefs, setTradingPrefs] = useState({
    orderBookDisplay: 'quantity',
    priceChange: true,
    volume: true,
    priceChangeTime: '24h',
    currency: 'USDT',
    copyMarket: true,
    copyLimit: true,
    copyTrigger: true,
    copyTPSL: false,
    marginTrailing: true,
    marginLimit: true,
    marginOCO: true,
    marginTPSL: true
  });
  const [showPassword, setShowPassword] = useState(false);

  const toggleNotificationPref = (key) => {
    setNotificationPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleEmailPref = (key) => {
    setEmailPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleTradingPref = (key) => {
    setTradingPrefs(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const tabs = [
    { id: 'personal', label: 'Personal information', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'trading', label: 'Trading', icon: TrendingUp },
    { id: 'notification', label: 'Notification', icon: Bell }
  ];

  return (
    <div
      className="min-h-screen text-white p-6"
      style={{
        background: `linear-gradient(163.5deg, #11073aff 1.15%,  #0d0622ff 1.15%, #120738ff 1.15%), linear-gradient(348.8deg,  #140a35ff 1.15%, #170d3aff 1.15%, #120931ff 1.15%,  #0e072aff 1.15%)`
      }}
    >
      <div className="w-full max-w-[1200px] mx-auto bg-[#0B1739] rounded-2xl p-6 mb-6">

        <div className="max-w-7xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-700 mb-8 justify-center">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${activeTab === tab.id
                      ? 'border-purple-500 text-white'
                      : 'border-transparent text-gray-400 hover:text-gray-300'
                    }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Personal Information Tab */}
          {activeTab === 'personal' && (
            <div className="space-y-6">
              {/* KYC Verification */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Pending identity verification (KYC)</h3>
                    <p className="text-gray-400 text-sm">After completing KYC, you can enjoy full access to all services and features</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <CreditCard className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">National ID</div>
                        <div className="text-sm text-gray-400">Your government-issued ID for identity verification as part of the KYC process</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">1234-5678-9101</span>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Edit
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Full Name</div>
                        <div className="text-sm text-gray-400">This is your legal name used for identity verification and compliance purposes</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Submit
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Globe className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Nationality</div>
                        <div className="text-sm text-gray-400">Specify your country of citizenship to comply with platform regulations</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Submit
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <Settings className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Address</div>
                        <div className="text-sm text-gray-400">We need your residential address for verification and regulatory compliance</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Submit
                    </button>
                  </div>
                </div>
              </div>

              {/* My Profile */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">My Profile</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <User className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Nickname</div>
                        <div className="text-sm text-gray-400">This is your display name that will appear to others on the platform</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">FalconXUser1234</span>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Change Nickname
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Camera className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Photo</div>
                        <div className="text-sm text-gray-400">Upload a profile picture to personalize your account and make it recognizable</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-sm font-semibold">
                        JD
                      </div>
                      <button className="px-4 py-2 border border-red-500 text-red-500 hover:bg-red-500/10 rounded-lg text-sm font-medium transition-colors">
                        Delete
                      </button>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Upload
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Email</div>
                        <div className="text-sm text-gray-400">We use this email for account verification and important notifications</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">John-Doe@gmail.com</span>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Change email
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Smartphone className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Phone Number</div>
                        <div className="text-sm text-gray-400">Your phone number helps secure your account with two-factor authentication</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">(555) 123-4567</span>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Change Phone Number
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <TrendingUp className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Trading Fee Level</div>
                        <div className="text-sm text-gray-400">This shows the current discount or rate applied to your trading fees based on your activity</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">VIP 0: 0.01%</span>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        More Details
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Account Management */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">Account management</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <UserMinus className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Freeze Account</div>
                        <div className="text-sm text-gray-400">Temporarily disable your account to prevent any activity while keeping your data intact</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <UserX className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Close Account</div>
                        <div className="text-sm text-gray-400">Once you close your account, it is permanent and can't be restored</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              {/* Pending Security Features */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <div className="flex items-start gap-4 mb-8">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <Shield className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Pending security features</h3>
                    <p className="text-gray-400 text-sm">Protect your funds by improving account security</p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Key className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">Passkeys</span>
                          <span className="px-2 py-0.5 bg-green-500/20 text-green-500 text-xs rounded">Recommended</span>
                        </div>
                        <div className="text-sm text-gray-400">Use passkeys for a secure, passwordless login experience, tied to your device</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Set up
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Smartphone className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Phone authentication</div>
                        <div className="text-sm text-gray-400">Enable phone authentication for additional security during logins and transactions</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Set up
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <Lock className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Anti-phishing code</div>
                        <div className="text-sm text-gray-400">Set up a personalized code to ensure emails from the platform are authentic and not phishing attempts</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Set up
                    </button>
                  </div>
                </div>
              </div>

              {/* Authentication Methods */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">Authentication methods</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Shield className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Authenticator app</div>
                        <div className="text-sm text-gray-400">Link an authenticator app for secure two-factor authentication when accessing your account</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Read guide
                      </button>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Change authenticator app
                      </button>
                      <button className="px-4 py-2 border border-gray-600 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors">
                        Turn off
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Email authentication</div>
                        <div className="text-sm text-gray-400">Use email authentication for login and transaction confirmations to enhance account security</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400">John-Doe@gmail.com</span>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Change email
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <Lock className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Login password</div>
                        <div className="text-sm text-gray-400">Set a strong password to protect your account from unauthorized access</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">••••••••</span>
                        <button onClick={() => setShowPassword(!showPassword)} className="text-gray-400 hover:text-gray-300">
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                        Change password
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Security */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">Advanced security</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Settings className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Device management</div>
                        <div className="text-sm text-gray-400">Review and manage all devices currently authorized to access your account</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Manage
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <TrendingUp className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Trading permissions</div>
                        <div className="text-sm text-gray-400">Control what types of trades and transactions your account is allowed to perform</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors">
                      Turn on
                    </button>
                  </div>
                </div>
              </div>

              {/* Trusted Devices */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">Trusted Devices and IP Addresses</h3>

                <div className="grid grid-cols-4 gap-4 mb-6 text-sm text-gray-400 font-medium">
                  <div>Trusted Device</div>
                  <div>Login IP</div>
                  <div>Recent Activity</div>
                  <div>Recent Activity Device</div>
                </div>

                <div className="flex flex-col items-center justify-center py-16">
                  <Search className="w-16 h-16 text-blue-500 mb-4" />
                  <p className="text-gray-400">No records found</p>
                </div>
              </div>
            </div>
          )}

          {/* Trading Tab */}
          {activeTab === 'trading' && (
            <div className="space-y-6 pb-32">
              {/* General Settings */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">General Settings</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Settings className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Order Book Display</div>
                        <div className="text-sm text-gray-400">Select which information you want to see for the order book in the trading market.</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="orderBook"
                          checked={tradingPrefs.orderBookDisplay === 'cumulative'}
                          onChange={() => setTradingPrefs(prev => ({ ...prev, orderBookDisplay: 'cumulative' }))}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">Cumulative Quantity/Amount</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="orderBook"
                          checked={tradingPrefs.orderBookDisplay === 'quantity'}
                          onChange={() => setTradingPrefs(prev => ({ ...prev, orderBookDisplay: 'quantity' }))}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-purple-500">Quantity/Amount</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <TrendingUp className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Crypto List Info Display</div>
                        <div className="text-sm text-gray-400">Select the details you want to see for the crypto list in the trading market.</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={tradingPrefs.priceChange}
                          onChange={() => toggleTradingPref('priceChange')}
                          className="w-4 h-4 rounded accent-purple-500"
                        />
                        <span className="text-sm text-purple-500">Price Change</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={tradingPrefs.volume}
                          onChange={() => toggleTradingPref('volume')}
                          className="w-4 h-4 rounded accent-purple-500"
                        />
                        <span className="text-sm text-purple-500">Volume</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Settings className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Price Change Start Time</div>
                        <div className="text-sm text-gray-400">Set the time from which price changes will be calculated, helping you track daily or custom intervals.</div>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="priceChangeTime"
                          checked={tradingPrefs.priceChangeTime === '24h'}
                          onChange={() => setTradingPrefs(prev => ({ ...prev, priceChangeTime: '24h' }))}
                          className="w-4 h-4"
                        />
                        <span className="text-sm text-purple-500">24H</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="priceChangeTime"
                          checked={tradingPrefs.priceChangeTime === 'utc'}
                          onChange={() => setTradingPrefs(prev => ({ ...prev, priceChangeTime: 'utc' }))}
                          className="w-4 h-4"
                        />
                        <span className="text-sm">UTC Time</span>
                      </label>
                      <label className="flex items-center gap-2 opacity-50">
                        <input
                          type="radio"
                          name="priceChangeTime"
                          disabled
                          className="w-4 h-4"
                        />
                        <span className="text-sm">UTC+8</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <Settings className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Currency</div>
                        <div className="text-sm text-gray-400">Choose your preferred currency for displaying crypto prices across the platform</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                      USDT
                      <span className="text-xs">▼</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Copy Trading & Margin Order Confirmation */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#0B1739] rounded-2xl p-8">
                  <h3 className="text-xl font-semibold mb-3">Copy Trading order confirmation</h3>
                  <p className="text-sm text-gray-400 mb-6">Manage confirmation prompts for selected spot order types.</p>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Market order</span>
                      <button
                        onClick={() => toggleTradingPref('copyMarket')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.copyMarket ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.copyMarket ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Limit order</span>
                      <button
                        onClick={() => toggleTradingPref('copyLimit')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.copyLimit ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.copyLimit ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Trigger order</span>
                      <button
                        onClick={() => toggleTradingPref('copyTrigger')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.copyTrigger ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.copyTrigger ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">TP/SL</span>
                      <button
                        onClick={() => toggleTradingPref('copyTPSL')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.copyTPSL ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.copyTPSL ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0B1739] rounded-2xl p-8">
                  <h3 className="text-xl font-semibold mb-3">Margin order confirmation</h3>
                  <p className="text-sm text-gray-400 mb-6">Manage confirmation prompts for selected margin order types.</p>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Trailing stop</span>
                      <button
                        onClick={() => toggleTradingPref('marginTrailing')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.marginTrailing ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.marginTrailing ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Limit order</span>
                      <button
                        onClick={() => toggleTradingPref('marginLimit')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.marginLimit ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.marginLimit ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">OCO</span>
                      <button
                        onClick={() => toggleTradingPref('marginOCO')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.marginOCO ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.marginOCO ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">TP/SL</span>
                      <button
                        onClick={() => toggleTradingPref('marginTPSL')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${tradingPrefs.marginTPSL ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${tradingPrefs.marginTPSL ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}




          {/* Notification Tab */}
          {activeTab === 'notification' && (
            <div className="space-y-6 pb-48">
              {/* General Settings */}
              <div className="bg-[#0B1739] rounded-2xl p-8">
                <h3 className="text-xl font-semibold mb-6">General Settings</h3>

                <div className="space-y-6">
                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Globe className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Notification Language</div>
                        <div className="text-sm text-gray-400">All platform notifications such as SMS, emails, push and in-app notifications will be delivered to you in this language.</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                      English
                      <span className="text-xs">▼</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4 border-b border-gray-700">
                    <div className="flex items-center gap-4">
                      <Volume2 className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Notification Sound</div>
                        <div className="text-sm text-gray-400">Select the sound to play when a new notification arrives.</div>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors flex items-center gap-2">
                      Default
                      <span className="text-xs">▼</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center gap-4">
                      <MessageSquare className="w-5 h-5 text-gray-400" />
                      <div>
                        <div className="font-medium">Important Message Popups</div>
                        <div className="text-sm text-gray-400">If you don't want to be disturbed by pop-ups while trading, disable this feature</div>
                      </div>
                    </div>
                    <button className="w-12 h-6 rounded-full bg-gray-600 relative">
                      <div className="absolute top-0.5 translate-x-0.5 w-5 h-5 bg-white rounded-full" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Notification Preferences & Email Subscriptions */}
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-[#0B1739] rounded-2xl p-8">
                  <h3 className="text-xl font-semibold mb-3">Notification Preferences</h3>
                  <p className="text-sm text-gray-400 mb-6">Select notifications for popup and sound alerts.</p>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Security</span>
                      <button
                        onClick={() => toggleNotificationPref('security')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${notificationPrefs.security ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${notificationPrefs.security ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Deposit & Withdraw</span>
                      <button
                        onClick={() => toggleNotificationPref('deposit')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${notificationPrefs.deposit ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${notificationPrefs.deposit ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Trade</span>
                      <button
                        onClick={() => toggleNotificationPref('trade')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${notificationPrefs.trade ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${notificationPrefs.trade ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">News & Promosions</span>
                      <button
                        onClick={() => toggleNotificationPref('news')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${notificationPrefs.news ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${notificationPrefs.news ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0B1739] rounded-2xl p-8">
                  <h3 className="text-xl font-semibold mb-3">Email & SMS Subscriptions</h3>
                  <p className="text-sm text-gray-400 mb-6">Manage your Email and SMS update preferences.</p>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Promotion: Our latest events, offers and more</span>
                      <button
                        onClick={() => toggleEmailPref('promotion')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${emailPrefs.promotion ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${emailPrefs.promotion ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Coinie Learn: The fundamentals of crypto trading</span>
                      <button
                        onClick={() => toggleEmailPref('coinie_learn')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${emailPrefs.coinie_learn ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${emailPrefs.coinie_learn ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Coinie Insights: Our latest crypto analysis</span>
                      <button
                        onClick={() => toggleEmailPref('coinie_insights')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${emailPrefs.coinie_insights ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${emailPrefs.coinie_insights ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between py-3">
                      <span className="text-sm">Coinie Rewards: Boost your earnings</span>
                      <button
                        onClick={() => toggleEmailPref('coinie_rewards')}
                        className={`w-12 h-6 rounded-full transition-colors relative ${emailPrefs.coinie_rewards ? 'bg-purple-500' : 'bg-gray-600'
                          }`}
                      >
                        <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${emailPrefs.coinie_rewards ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

















        </div>
      </div>
    </div>
  );
}