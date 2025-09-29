import React from 'react';
import vector1 from "../Components/Vector1.png"
import vector2 from "../Components/Vector1.png"
import vector3 from "../Components/Vector1.png"

const PopularWallet = () => {
  const cryptoData = [
    {
      name: 'Bitcoin',
      symbol: 'BTC/USDT',
      price: '$40,322.50',
      change: '+0.23%',
      
      bgColor: 'bg-orange-500',
      
     
      vector: vector1
    },
    {
      name: 'Ethereum',
      symbol: 'ETH/USDT',
      price: '$40,322.50',
      change: '+0.23%',
    
      bgColor: 'bg-purple-500',
     
      
      vector: vector2
    },
    {
      name: 'Ripple',
      symbol: 'XRP/USDT',
      price: '$40,322.50',
      change: '+0.23%',
      
      bgColor: 'bg-cyan-500',
      vector: vector3
    }
  ];

  return (
    <section className="w-full py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
       
        <div className="text-center mb-16">
          <h2 
            className="text-white font-bold"
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: 'clamp(28px, 6vw, 48px)',
              fontWeight: 600,
              marginBottom: '16px'
            }}
          >
            Popular Wallet
          </h2>
        </div>

       
        <div className="flex justify-center mb-16">
          <div className="flex flex-col lg:flex-row gap-8 items-center">
            {cryptoData.map((crypto, index) => (
              <div 
                key={index}
                className="bg-gray-900/40 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 p-6"
                style={{
                  width: '309.75px',
                  height: '219.45px',
                  borderRadius: '24.15px'
                }}
              >
               
                <div className="flex justify-between items-start mb-6">
                  <h3 
                    className="text-white"
                    style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500,
                      fontSize: '18.9px',
                      lineHeight: '100%'
                    }}
                  >
                    {crypto.name}
                  </h3>
                  <p 
                    className="text-gray-400"
                    style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 400,
                      fontSize: '14.7px',
                      lineHeight: '100%'
                    }}
                  >
                    {crypto.symbol}
                  </p>
                </div>
                
             
                <div className="mb-6">
                  <p 
                    className="text-white"
                    style={{
                      fontFamily: 'Rajdhani, sans-serif',
                      fontWeight: 600,
                      fontSize: '37.8px',
                      lineHeight: '100%'
                    }}
                  >
                    {crypto.price}
                  </p>
                </div>
                
              
                <div className="flex justify-between items-end">
                  <span 
                    className={`${crypto.bgColor} text-white px-3 py-2 rounded-full`}
                    style={{
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500,
                      fontSize: '14.7px',
                      lineHeight: '100%',
                      borderRadius: '56.7px'
                    }}
                  >
                    {crypto.change}
                  </span>
                  
                  
                  <div 
                    className={`${crypto.chartBg} rounded flex items-center justify-center overflow-hidden`}
                    style={{
                      width: '101.85px',
                      height: '37.8px',
                      border: `2.1px solid ${crypto.changeColor}`
                    }}
                  >
                    <img 
                      src={crypto.vector} 
                      alt={`${crypto.name} Chart`}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

       
        <div className="text-center">
          <button 
            className="text-purple-400 border border-purple-400 hover:bg-purple-400 hover:text-white transition-all duration-200 transform hover:scale-105 px-8 py-3 rounded-full"
            style={{
              fontFamily: 'DM Sans, sans-serif',
              fontWeight: 500,
              fontSize: '16.8px',
              lineHeight: '100%',
              borderRadius: '36.75px'
            }}
            onClick={() => {
              console.log('Connect Wallet clicked');
            }}
          >
            Connect Wallet
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularWallet;