import React from 'react';

import illustrationImage from './illustrations.png';

const WhyChooseUsSection = () => {
  return (
    <div className="w-full relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-32 lg:py-44">


        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">


          <div className="flex-1 w-full order-1 lg:order-2">

            <h2
              className="text-white text-center lg:text-left"
              style={{
                fontFamily: 'Rubik',
                fontWeight: 700,
                fontSize: 'clamp(28px, 7vw, 40px)',
                lineHeight: '118%',
                letterSpacing: '0%'
              }}
            >
              Why you should choose
            </h2>


            <div>
              <h2
                className="text-blue-500 mb-4 md:mb-6 text-center lg:text-left"
                style={{
                  fontFamily: 'Rubik',
                  fontWeight: 700,
                  fontSize: 'clamp(32px, 8vw, 48px)',
                  lineHeight: '118%',
                  letterSpacing: '0%'
                }}
              >
                US
              </h2>

              <p
                className="text-gray-300 mb-6 md:mb-8 text-sm md:text-base text-center lg:text-left"
                style={{
                  fontFamily: 'Rubik',
                  fontWeight: 400,
                  lineHeight: '28px',
                  letterSpacing: '1%'
                }}
              >
                Experience the next generation cryptocurrency platform. No financial borders, extra fees, and fake reviews. Be part of the decentralized revolution and join a global community of miners powering the future of finance through secure and decentralized blockchain networks.
              </p>

              <div className="text-center lg:text-left">
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold px-6 md:px-8 py-2.5 md:py-3 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 text-sm md:text-base">
                  Learn More
                </button>
              </div>
            </div>
          </div>


          <div className="flex-1 w-full order-2 lg:order-1">
            <img
              src={illustrationImage}
              alt="Crypto mining illustration"
              className="w-full h-auto object-contain drop-shadow-2xl mx-auto"
              style={{
                maxWidth: '598.78px',
                maxHeight: '354.89px'
              }}
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default WhyChooseUsSection;