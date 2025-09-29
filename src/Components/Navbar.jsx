import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from "../Components/logo.png";
import chat1 from "../Components/chat1.png";
import coin1 from "../Components/coin.png";



const NavHeroSection = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="w-full min-h-screen relative overflow-hidden">

      <nav className="w-full fixed top-0 z-50 bg-transparent backdrop-blur-md bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">


            <div className="flex items-center flex-shrink-0">
              <img
                src={logo}
                alt="Logo"
                className="rounded-full w-10 h-10 md:w-[54.6px] md:h-[54.6px]"
              />
            </div>


            <div className="hidden md:flex items-center space-x-6 ml-[350px]">
              <Link
                to="/products"
                className="text-gray-300 hover:text-white transition-colors duration-200 hover:bg-white/10 rounded-md px-3 py-2"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '14.7px',
                  lineHeight: '100%'
                }}
              >
                Products
              </Link>
              <Link
                to="/pricing"
                className="text-gray-300 hover:text-white transition-colors duration-200 hover:bg-white/10 rounded-md px-3 py-2"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '14.7px',
                  lineHeight: '100%'
                }}
              >
                Pricing
              </Link>
              <Link
                to="/market"
                className="text-gray-300 hover:text-white transition-colors duration-200 hover:bg-white/10 rounded-md px-3 py-2"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '14.7px',
                  lineHeight: '100%'
                }}
              >
                Market
              </Link>
              <Link
                to="/support"
                className="text-gray-300 hover:text-white transition-colors duration-200 hover:bg-white/10 rounded-md px-3 py-2"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 400,
                  fontSize: '14.7px',
                  lineHeight: '100%'
                }}
              >
                Support
              </Link>
            </div>


            <div className="hidden md:flex items-center space-x-3">
              <button
                className="text-gray-300 hover:text-white transition-colors duration-200 px-4 py-2 rounded-md hover:bg-white/10"
                style={{
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 500,
                  fontSize: '12.6px',
                  lineHeight: '100%'
                }}
              >
                Login
              </button>
              <button
                className="text-white px-6 py-2 rounded-full hover:opacity-90 transition-all duration-200 transform hover:scale-105 hover:shadow-lg"
                style={{
                  backgroundColor: '#CB3CFF',
                  fontFamily: 'DM Sans, sans-serif',
                  fontWeight: 500,
                  fontSize: '12.6px',
                  lineHeight: '100%'
                }}
              >
                Sign up
              </button>
            </div>


            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-300 hover:text-white p-2 rounded-md hover:bg-white/10 transition-colors duration-200"
              >
                {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>


          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-black/20 backdrop-blur-sm rounded-lg mt-2">
                <Link
                  to="/products"
                  className="text-gray-300 hover:text-white block px-3 py-2 text-sm font-medium hover:bg-white/10 rounded-md transition-colors duration-200"
                  style={{
                    fontFamily: 'DM Sans, sans-serif'
                  }}
                >
                  Products
                </Link>
                <Link
                  to="/pricing"
                  className="text-gray-300 hover:text-white block px-3 py-2 text-sm font-medium hover:bg-white/10 rounded-md transition-colors duration-200"
                  style={{
                    fontFamily: 'DM Sans, sans-serif'
                  }}
                >
                  Pricing
                </Link>
                <Link
                  to="/market"
                  className="text-gray-300 hover:text-white block px-3 py-2 text-sm font-medium hover:bg-white/10 rounded-md transition-colors duration-200"
                  style={{
                    fontFamily: 'DM Sans, sans-serif'
                  }}
                >
                  Market
                </Link>
                <Link
                  to="/support"
                  className="text-gray-300 hover:text-white block px-3 py-2 text-sm font-medium hover:bg-white/10 rounded-md transition-colors duration-200"
                  style={{
                    fontFamily: 'DM Sans, sans-serif'
                  }}
                >
                  Support
                </Link>
                <div className="pt-2 space-y-2">
                  <button
                    className="w-full text-gray-300 hover:text-white px-3 py-2 text-sm font-medium hover:bg-white/10 rounded-md transition-colors duration-200"
                    style={{
                      fontFamily: 'DM Sans, sans-serif'
                    }}
                  >
                    Login
                  </button>
                  <button
                    className="w-full text-white px-6 py-2.5 rounded-full hover:opacity-90 transition-all duration-200"
                    style={{
                      backgroundColor: '#CB3CFF',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500,
                      fontSize: '14px'
                    }}
                  >
                    Sign up
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>


      <section className="w-full relative mt-16 md:mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-20 pb-8">


          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">


            <div className="space-y-6 md:space-y-8">

              <h1
                className="text-white"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 500,
                  fontSize: 'clamp(28px, 8vw, 64px)',
                  lineHeight: '1.15',
                  letterSpacing: '-0.02em'
                }}
              >
                Trade Smarter. <span
                  className="bg-gradient-to-r from-purple-400 via-purple-300 to-pink-300 bg-clip-text text-transparent"
                  style={{ fontWeight: 500 }}
                >
                  Earn
                </span>
                <br />
                <span
                  className="bg-gradient-to-r from-purple-400 via-purple-300 to-pink-300 bg-clip-text text-transparent"
                  style={{ fontWeight: 500 }}
                >
                  While You Hold
                </span>
              </h1>


              <p
                className="text-gray-300 max-w-lg text-sm md:text-base lg:text-lg"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  lineHeight: '1.6',
                  letterSpacing: '0%'
                }}
              >
                A subscription-based crypto platform built for passive investors and active traders alike.
              </p>


              <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2">
                <button
                  className="text-white font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-xl rounded-full text-sm md:text-base px-8 md:px-12 py-3 md:py-4"
                  style={{
                    backgroundColor: '#CB3CFF',
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  Start Your Journey
                </button>
                <button
                  className="text-white font-medium border border-white/20 hover:border-white/40 transition-all duration-200 rounded-full hover:bg-white/5 text-sm md:text-base px-6 md:px-8 py-3 md:py-4"
                  style={{
                    fontFamily: 'Inter, sans-serif'
                  }}
                >
                  View Plans
                </button>
              </div>


              <div className="pt-4 md:pt-6">
                <div className="rounded-xl overflow-hidden">
                  <img
                    src={coin1}
                    alt="Cryptocurrency Logos"
                    className="max-w-full h-auto w-auto"
                    style={{
                      height: 'clamp(50px, 15vw, 80px)',
                      opacity: 0.8
                    }}
                  />
                </div>
              </div>
            </div>


            <div className="flex justify-center lg:justify-end relative order-first lg:order-last">
              <div className="space-y-4 md:space-y-6 w-full max-w-md lg:max-w-none">
                <div
                  className="rounded-2xl backdrop-blur-sm overflow-hidden shadow-2xl mx-auto"
                  style={{
                    width: '100%',
                    maxWidth: '400px',
                    height: 'auto',
                    aspectRatio: '400/350',
                    backgroundColor: 'rgba(23, 29, 51, 0.3)'
                  }}
                >
                  <img
                    src={chat1}
                    alt="Trading Chart"
                    className="w-full h-full object-cover"
                    style={{ opacity: 0.9 }}
                  />
                </div>


                <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2 md:gap-3">
                  <button
                    className="text-white transition-all duration-200 transform hover:scale-105 rounded-full text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5"
                    style={{
                      backgroundColor: '#CB3CFF',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500
                    }}
                  >
                    Send
                  </button>
                  <button
                    className="text-white transition-all duration-200 transform hover:scale-105 rounded-full text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5"
                    style={{
                      backgroundColor: '#FF8811',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500
                    }}
                  >
                    Receive
                  </button>
                  <button
                    className="text-white transition-all duration-200 transform hover:scale-105 rounded-full text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5"
                    style={{
                      backgroundColor: '#11A3FF',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500
                    }}
                  >
                    Exchange
                  </button>
                  <button
                    className="text-white transition-all duration-200 transform hover:scale-105 rounded-full text-xs md:text-sm px-3 md:px-4 py-2 md:py-2.5"
                    style={{
                      backgroundColor: '#9111FF',
                      fontFamily: 'DM Sans, sans-serif',
                      fontWeight: 500
                    }}
                  >
                    Trade
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NavHeroSection;