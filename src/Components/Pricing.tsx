import React, { useState } from 'react';

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="w-full relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12">


        <div className="flex justify-center mb-12 lg:mb-16">
          <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-full p-1 flex items-center">
            <button
              className={`px-6 md:px-8 py-2.5 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${!isYearly
                  ? 'bg-black text-white shadow-lg'
                  : 'text-white hover:text-opacity-80'
                }`}
              onClick={() => setIsYearly(false)}
            >
              MONTHLY
            </button>
            <button
              className={`px-6 md:px-8 py-2.5 md:py-3 rounded-full font-semibold transition-all duration-300 text-sm md:text-base ${isYearly
                  ? 'bg-black text-white shadow-lg'
                  : 'text-white hover:text-opacity-80'
                }`}
              onClick={() => setIsYearly(true)}
            >
              YEARLY
            </button>
          </div>
        </div>


        <div className="flex flex-col lg:flex-row justify-center items-center lg:rounded-3xl overflow-hidden gap-6 lg:gap-0">


          <div
            className=" p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-black hover:border-opacity-30 hover:z-10 hover:shadow-2xl rounded-3xl lg:hover:rounded-3xl group relative w-full max-w-sm lg:max-w-none"
            style={{
              width: '100%',
              maxWidth: '315px',
              height: '492px',
              background: 'linear-gradient(334.16deg, #FF4081 -42.77%, #311B92 7.56%, #CB3CFF 49.52%, #84FFFF 130.63%)'
            }}
          >
            <div className="bg-white rounded-full px-4 py-2 inline-block mb-6 w-full text-center">
              <span className="text-black font-bold text-sm">FREE</span>
            </div>

            <div className="text-center mb-6">
              <span className="text-white text-lg">$</span>
              <span className="text-white text-5xl font-bold">0</span>
            </div>

            <div className="space-y-3 mb-4 text-center">
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Nam sollicitudin dignissim</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Cras convallis lacus</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Quisque ut metus</p>
            </div>

            <div className="border-t border-white border-opacity-20 my-4"></div>

            <div className="mb-6 text-center">
              <p className="text-white text-opacity-60 group-hover:text-opacity-80 text-xs leading-relaxed">
                Interdum et malesuada fames ac ante ipsum primis in faucibus.
              </p>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2 px-6 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 text-sm">
              CHOOSE PLAN
            </button>
          </div>

          <div
            className="bg-black lg:border-r border-white border-opacity-10 p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:z-10 hover:shadow-2xl rounded-3xl lg:hover:rounded-3xl relative w-full max-w-sm lg:max-w-none"
            style={{
              width: '100%',
              maxWidth: '315px',
              height: '492px'
            }}
          >
            <div
              className="rounded-2xl px-4 py-2 inline-block mb-6 w-full text-center"
              style={{ background: 'linear-gradient(135deg, #CB3CFF 0%, #84FFFF 100%)' }}
            >
              <span className="text-black font-bold text-sm">BEST VALUE</span>
            </div>

            <div className="text-center mb-6">
              <span className="text-white text-lg">$</span>
              <span className="text-white text-5xl font-bold">10</span>
            </div>

            <div className="space-y-3 mb-4 text-center">
              <p className="text-white text-sm">Nam sollicitudin dignissim</p>
              <p className="text-white text-sm">Cras convallis lacus</p>
              <p className="text-white text-sm">Quisque ut metus</p>
              <p className="text-white text-sm">Vivamus sit amet</p>
              <p className="text-white text-sm">Cras convallis lacus orci</p>
            </div>

            <div className="border-t border-white border-opacity-20 my-4"></div>

            <div className="mb-6 text-center">
              <p className="text-white text-opacity-80 text-xs leading-relaxed">
                Interdum et malesuada fames ac ante ipsum primis in faucibus.
              </p>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-2 px-6 rounded-full hover:from-purple-600 hover:to-pink-600 transition-all duration-300 text-sm">
              CHOOSE PLAN
            </button>
          </div>


          <div
            className="backdrop-blur-lg lg:border-r border-white border-opacity-10 p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-black hover:border-opacity-30 hover:z-10 hover:shadow-2xl rounded-3xl lg:hover:rounded-3xl group relative w-full max-w-sm lg:max-w-none"
            style={{
              width: '100%',
              maxWidth: '315px',
              height: '492px',
              background: 'linear-gradient(334.16deg, #FF4081 -42.77%, #311B92 7.56%, #CB3CFF 49.52%, #84FFFF 130.63%)'
            }}
          >
            <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-full px-4 py-2 inline-block mb-6 w-full text-center">
              <span className="text-white font-bold text-sm">PRO</span>
            </div>

            <div className="text-center mb-6">
              <span className="text-white text-lg">$</span>
              <span className="text-white text-5xl font-bold">50</span>
            </div>

            <div className="space-y-3 mb-4 text-center">
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Nam sollicitudin dignissim</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Cras convallis lacus</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Quisque ut metus</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Vivamus sit amet</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Cras convallis lacus orci</p>
            </div>

            <div className="border-t border-white border-opacity-20 my-4"></div>

            <div className="mb-6 text-center">
              <p className="text-white text-opacity-60 group-hover:text-opacity-80 text-xs leading-relaxed">
                Interdum et malesuada fames ac ante ipsum primis in faucibus.
              </p>
            </div>

            <button className="w-full bg-black text-white font-semibold py-2 px-6 rounded-full hover:bg-gray-800 transition-all duration-300 text-sm">
              CHOOSE PLAN
            </button>
          </div>


          <div
            className="backdrop-blur-lg p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-black hover:border-opacity-30 hover:z-10 hover:shadow-2xl rounded-3xl lg:hover:rounded-3xl group relative w-full max-w-sm lg:max-w-none"
            style={{
              width: '100%',
              maxWidth: '315px',
              height: '492px',
              background: 'linear-gradient(334.16deg, #FF4081 -42.77%, #311B92 7.56%, #CB3CFF 49.52%, #84FFFF 130.63%)'
            }}
          >
            <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-full px-4 py-2 inline-block mb-6 w-full text-center">
              <span className="text-white font-bold text-sm">VIP</span>
            </div>

            <div className="text-center mb-6">
              <span className="text-white text-lg">$</span>
              <span className="text-white text-5xl font-bold">99</span>
            </div>

            <div className="space-y-3 mb-4 text-center">
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Nam sollicitudin dignissim</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Cras convallis lacus</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Quisque ut metus</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Vivamus sit amet</p>
              <p className="text-white text-opacity-80 group-hover:text-white text-sm">Cras convallis lacus orci</p>
            </div>

            <div className="border-t border-white border-opacity-20 my-4"></div>

            <div className="mb-6 text-center">
              <p className="text-white text-opacity-60 group-hover:text-opacity-80 text-xs leading-relaxed">
                Interdum et malesuada fames ac ante ipsum primis in faucibus.
              </p>
            </div>

            <button className="w-full bg-black text-white font-semibold py-2 px-6 rounded-full hover:bg-gray-800 transition-all duration-300 text-sm">
              CHOOSE PLAN
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PricingSection;