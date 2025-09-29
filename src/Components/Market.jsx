import React from 'react';
import vector1 from '../Components/vector1.png';
import vector2 from '../Components/vector1.png';
import vector3 from '../Components/vector1.png';
import crypto1 from '../Components/crypto1.png';
import crypto2 from '../Components/crypto2.png';
import crypto3 from '../Components/crypto3.png';
import map from "../Components/map.png"
import group1 from "../Components/Group1.png"
import group2 from "../Components/Group2.png"
import group3 from "../Components/Group3.png"
import group4 from "../Components/Group4.png"
import group5 from "../Components/Group5.png"

const MarketTrend = () => {
  const cryptoData = [
    {
      id: 1,
      cryptoIcon: crypto1,
      name: 'Bitcoin',
      symbol: 'BTC',
      price: '$32,554.32',
      change: '+1.21',
      vector: vector1,
      isPositive: true
    },
    {
      id: 2,
      cryptoIcon: crypto2,
      name: 'Ethereum',
      symbol: 'ETH',
      price: '$32,554.32',
      change: '+0.87',
      vector: vector2,
      isPositive: true
    },
    {
      id: 3,
      cryptoIcon: crypto3,
      name: 'Ripple',
      symbol: 'XRP',
      price: '$32,554.32',
      change: '+1.42',
      vector: vector3,
      isPositive: true
    }
  ];

  return (
    <div className="text-white py-8 md:py-16 px-4" style={{
    }}>
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row items-start gap-8 mb-12 md:mb-16 px-0 md:px-8">

          <div className="w-full lg:w-[35%] lg:mt-8 text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6">
              Market Trend
            </h2>
            <p className="text-gray-300 text-base md:text-lg mb-6 md:mb-8 max-w-md leading-relaxed mx-auto lg:mx-0">
              Coinlo maintains crypto insurance coverage of USD in cold storage backed by FDIC insurance, up to a maximum of $250,000.
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 px-6 md:px-8 py-2.5 md:py-3 rounded-full text-white font-medium transition-colors">
              Start Trading
            </button>
          </div>



          <div className="w-full lg:w-[65%] overflow-x-auto">
            <div className="overflow-hidden min-w-[320px]" style={{
              width: '100%',
              maxWidth: '100%',
              borderRadius: '16px',
              borderWidth: '2.1px',
              borderColor: 'rgba(18, 25, 38, 0.5)',
              borderStyle: 'solid'
            }}>

              <div className="hidden md:grid gap-3 px-6 py-4 text-gray-400 text-sm" style={{ gridTemplateColumns: '35px 180px 120px 110px 90px 90px' }}>
                <div className="text-left">#</div>
                <div className="text-left">Name</div>
                <div className="text-right">Price</div>
                <div className="text-right">24h change</div>
                <div className="text-center">Chart</div>
                <div className="text-center">Trade</div>
              </div>


              {cryptoData.map((crypto, index) => (
                <div key={crypto.id} className="px-4 md:px-6 py-4 border-b border-gray-700/20 last:border-b-0 hover:bg-gray-700/20 transition-colors">

                  <div className="md:hidden flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-gray-400 text-sm">{index + 1}</span>
                      <img
                        src={crypto.cryptoIcon}
                        alt={`${crypto.name} icon`}
                        className="w-7 h-7"
                      />
                      <div>
                        <div className="font-semibold text-white">{crypto.name}</div>
                        <div className="text-gray-400 text-xs">{crypto.symbol}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-white text-sm">{crypto.price}</div>
                      <div className={`text-xs ${crypto.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                        {crypto.change}
                      </div>
                    </div>
                    <button className={`ml-3 px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${index === 0 ? 'bg-purple-600 hover:bg-purple-700 text-white' :
                      'border border-gray-600 hover:border-purple-500 text-gray-300 hover:text-white bg-transparent'
                      }`}>
                      Buy
                    </button>
                  </div>


                  <div className={`hidden md:grid gap-3 items-center ${index === 0 ? 'font-medium' : ''
                    }`} style={{
                      gridTemplateColumns: '35px 180px 120px 110px 90px 90px',
                      ...(index === 0 ? {
                        fontFamily: 'DM Sans',
                        fontWeight: '500',
                        fontSize: '16px',
                        lineHeight: '100%',
                        letterSpacing: '0%'
                      } : {})
                    }}>

                    <div className="text-gray-400 text-left">{index + 1}</div>


                    <div className="flex items-center gap-3">
                      <img
                        src={crypto.cryptoIcon}
                        alt={`${crypto.name} icon`}
                        style={{
                          width: '27.3px',
                          height: '27.3px'
                        }}
                      />
                      <div className="text-left">
                        <span className="font-semibold text-white">{crypto.name}</span>
                        <span className="text-gray-400 text-sm ml-2">{crypto.symbol}</span>
                      </div>
                    </div>


                    <div className="font-semibold text-white text-right">{crypto.price}</div>


                    <div className={`font-medium text-right ${crypto.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                      {crypto.change}
                    </div>


                    <div className="flex justify-center">
                      <div className="w-16 h-6">
                        <img
                          src={crypto.vector}
                          alt="Price chart"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>


                    <div className="flex justify-center">
                      <button className={`px-5 py-1.5 rounded-full text-sm font-medium transition-colors ${index === 0 ? 'bg-purple-600 hover:bg-purple-700 text-white' :
                        'border border-gray-600 hover:border-purple-500 text-gray-300 hover:text-white bg-transparent'
                        }`}>
                        Buy
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:flex gap-6 md:gap-8 justify-center mb-12 md:mb-16">
          <div className="text-center">
            <h3 className="text-white mb-2" style={{
              fontFamily: 'Gordita',
              fontWeight: 500,
              fontSize: 'clamp(32px, 5vw, 50.4px)',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}>45M+</h3>
            <p className="text-gray-400 text-sm md:text-base">User worldwide</p>
          </div>
          <div className="text-center">
            <h3 className="text-white mb-2" style={{
              fontFamily: 'Gordita',
              fontWeight: 500,
              fontSize: 'clamp(32px, 5vw, 50.4px)',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}>120</h3>
            <p className="text-gray-400 text-sm md:text-base">Country Supported</p>
          </div>
          <div className="text-center">
            <h3 className="text-white mb-2" style={{
              fontFamily: 'Gordita',
              fontWeight: 500,
              fontSize: 'clamp(32px, 5vw, 50.4px)',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}>73M+</h3>
            <p className="text-gray-400 text-sm md:text-base">Crypto Transactions</p>
          </div>
          <div className="text-center">
            <h3 className="text-white mb-2" style={{
              fontFamily: 'Gordita',
              fontWeight: 500,
              fontSize: 'clamp(32px, 5vw, 50.4px)',
              lineHeight: '100%',
              letterSpacing: '0%'
            }}>$470B</h3>
            <p className="text-gray-400 text-sm md:text-base">Assets on Platform</p>
          </div>
        </div>

        <div className="relative mt-12 md:mt-24 mb-12 md:mb-16">
          <img
            src={map}
            alt="Trading Chart"
            className="w-full h-[250px] md:h-[368px] object-cover"
            style={{ opacity: 0.9 }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-4">
              <h2 className="text-lg md:text-2xl font-bold mb-2" style={{ color: '#FF8811' }}>
                Buy and Earn
              </h2>
              <h2 className="text-white text-2xl md:text-4xl font-bold mb-2">
                Easily Buy and Earn
              </h2>
              <p className="text-white text-base md:text-xl">
                cryptocurrency
              </p>
            </div>
          </div>
        </div>


        <div className="mb-12 md:mb-16">

          <div className="grid grid-cols-2 md:flex md:flex-row gap-4 md:gap-5 mb-4 md:mb-0 justify-center items-center px-2 md:px-0">
            <img
              src={group1}
              alt="Trading Chart"
              className="w-full md:w-auto h-[180px] md:h-[350px] object-contain md:object-cover md:ml-8"
              style={{ opacity: 0.9 }}
            />
            <img
              src={group2}
              alt="Trading Chart"
              className="w-full md:w-[273px] h-[180px] md:h-[350px] object-contain md:object-cover md:ml-48"
              style={{ opacity: 0.9 }}
            />

            <img
              src={group3}
              alt="Trading Chart"
              className="hidden md:block md:w-auto h-[180px] md:h-[280px] object-contain md:object-cover md:ml-48 md:mt-8"
              style={{ opacity: 0.9 }}
            />
          </div>


          <div className="grid grid-cols-2 md:hidden gap-4 mb-4 justify-center items-center px-2">
            <img
              src={group3}
              alt="Trading Chart"
              className="w-full h-[180px] object-contain"
              style={{ opacity: 0.9 }}
            />
            <img
              src={group4}
              alt="Trading Chart"
              className="w-full h-[180px] object-contain"
              style={{ opacity: 0.9 }}
            />
          </div>


          <div className="flex md:hidden justify-center px-2">
            <img
              src={group5}
              alt="Trading Chart"
              className="w-1/2 h-[180px] object-contain"
              style={{ opacity: 0.9 }}
            />
          </div>


          <div className="hidden md:flex md:flex-row justify-center gap-4 md:gap-0 md:ml-20 items-center px-2 md:px-0">
            <img
              src={group4}
              alt="Trading Chart"
              className="w-full md:w-auto h-[180px] md:h-[368px] object-contain md:object-cover md:ml-60"
              style={{ opacity: 0.9 }}
            />
            <img
              src={group5}
              alt="Trading Chart"
              className="w-full md:w-auto h-[180px] md:h-[368px] object-contain md:object-cover md:ml-36"
              style={{ opacity: 0.9 }}
            />
          </div>
        </div>


        <div className="py-8 md:py-16 px-4 md:px-8 md:ml-32">
          <div className="max-w-6xl mx-auto">

            <h2 className="text-white mb-8 md:mb-16 text-center md:text-left" style={{
              fontFamily: 'Gordita',
              fontWeight: 400,
              fontSize: 'clamp(32px, 5vw, 50.4px)',
              lineHeight: '120%',
              letterSpacing: '0%'
            }}>
              Simple steps to get started
            </h2>


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">


              <div>

                <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-16">
                  <div className="text-gray-800" style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: 'clamp(36px, 5vw, 50.4px)',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}>01.</div>
                  <div>
                    <h3 className="text-white mb-2" style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 500,
                      fontSize: 'clamp(20px, 3vw, 25.2px)',
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}>Quick sign-up</h3>
                    <p className="text-gray-400 text-sm">
                      It'll take you 2 minutes top
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-16">
                  <div className="text-gray-800" style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: 'clamp(36px, 5vw, 50.4px)',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}>02.</div>
                  <div>
                    <h3 className="text-white mb-2" style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 500,
                      fontSize: 'clamp(20px, 3vw, 25.2px)',
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}>Security setup</h3>
                    <p className="text-gray-400 text-sm">
                      It'll take you 2 minutes top
                    </p>
                  </div>
                </div>


                <div className="flex items-center gap-4 md:gap-6 mb-8 lg:mb-0">
                  <div className="text-gray-800" style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: 'clamp(36px, 5vw, 50.4px)',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}>03.</div>
                  <div>
                    <h3 className="text-white mb-2" style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 500,
                      fontSize: 'clamp(20px, 3vw, 25.2px)',
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}>Connect Wallet</h3>
                    <p className="text-gray-400 text-sm">
                      It'll take you 2 minutes top
                    </p>
                  </div>
                </div>
              </div>


              <div>

                <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-16">
                  <div className="text-gray-800" style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: 'clamp(36px, 5vw, 50.4px)',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}>04.</div>
                  <div>
                    <h3 className="text-white mb-2" style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 500,
                      fontSize: 'clamp(20px, 3vw, 25.2px)',
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}>Start treading</h3>
                    <p className="text-gray-400 text-sm">
                      Start trading at your desired rate, and get paid
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:gap-6 mb-8 md:mb-16">
                  <div className="text-gray-800" style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: 'clamp(36px, 5vw, 50.4px)',
                    lineHeight: '100%',
                    letterSpacing: '0%'
                  }}>05.</div>
                  <div>
                    <h3 className="text-white mb-2" style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 500,
                      fontSize: 'clamp(20px, 3vw, 25.2px)',
                      lineHeight: '100%',
                      letterSpacing: '0%'
                    }}>Take off</h3>
                    <p className="text-gray-400 text-sm">
                      Enjoy your trading experience
                    </p>
                  </div>
                </div>


                <div className="flex justify-center md:justify-start">
                  <button
                    className="px-6 md:px-8 py-2.5 md:py-3 rounded-full text-white font-semibold"
                    style={{ background: 'linear-gradient(45deg, #CB3CFF)' }}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="py-12 md:py-16 px-4 md:px-8" style={{
          background: 'linear-gradient(100.51deg, #0a1334ff 7.82%, rgba(13, 13, 14, 0) 111.93%)',
        }}>
          <div className="max-w-4xl mx-auto text-center">

            <h2 className="text-white text-3xl md:text-5xl font-bold mb-4 md:mb-6 leading-tight">
              Get ready to explore the
              <br />
              crypto world
            </h2>


            <p className="text-gray-400 text-base md:text-lg mb-6 md:mb-8 px-4">
              Join now with <span className="text-white font-semibold">Coinie</span> to get the latest news and start mining now.
            </p>


            <button
              className="rounded-full text-white font-semibold text-base md:text-lg px-8 py-3"
              style={{
                background: '#CB3CFF',
                minWidth: '180px'
              }}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketTrend;