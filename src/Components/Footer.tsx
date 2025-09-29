import React from 'react';

const Footer = () => {
  return (
    <footer
      className="w-full relative overflow-hidden pt-16 pb-8"
      style={{
        // background: `linear-gradient(163.5deg, #020009ff 1.15%, #010109ff 18.57%, #000617 34.61%), linear-gradient(348.8deg, #05021aff 2.44%, #09092E 14.03%, #000617 30.32%, rgba(0, 6, 23, 0) 32.63%)`
      }}
    >

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 mb-12">

          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="text-white text-xl font-bold">Coinie</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-8">
              Coinie is the best platform to buy, sell and <br />exchange multiple cryptos with ease.
            </p>
            <div className="flex w-[170px]">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-gray-800 text-white placeholder-gray-400 px-4 py-3 rounded-l-full outline-none border border-gray-700 border-r-0"
                style={{
                  fontFamily: 'Inter, sans-serif'
                }}
              />
              <button
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-r-full font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-300 border border-purple-500"
                style={{
                  fontFamily: 'Inter, sans-serif'
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wider">COMPANY</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Affiliates</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Reviews</a></li>
            </ul>
          </div>


          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wider">PRODUCTS</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Buy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Sell</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Swap</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Receive</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Gateway</a></li>
            </ul>
          </div>


          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wider">LEARN</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Support</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Community</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Status</a></li>
            </ul>
          </div>


          <div>
            <h3 className="text-white font-semibold text-sm mb-4 tracking-wider">LEGAL</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">AML Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Cookie Policy</a></li>
            </ul>
          </div>

        </div>


        <div className="border-t border-gray-700 my-8"></div>


        <div className="flex flex-col md:flex-row justify-center items-center gap-40">


          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 Coin. All Rights Reserved.
          </div>


          <div className="flex space-x-4">

            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-300">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* Twitter */}
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-300">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>

            {/* Instagram */}
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-300">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.219.085.402-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.750-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.013C24.007 5.367 18.641.001 12.017.001z" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-300">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>

            {/* YouTube */}
            <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gray-700 transition-colors duration-300">
              <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;