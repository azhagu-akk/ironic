import { Play, FileText, Zap } from "lucide-react";
import image1 from "../assets/Image (58).png";
import image2 from "../assets/BG Image.png";
import { useState } from "react";

function HeroSection() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="min-h-screen relative bg-black  text-white overflow-hidden">
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(17,24,39,0.7),rgba(0,0,0,1))]" /> */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{ backgroundImage: `url(${image2})` }}
      />

      <div className="relative z-10">
        <header className="border-b border-gray-800/50 backdrop-blur-sm">
          <nav className="container mx-auto px-4 sm:px-6 py-4 sm:py-6">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                  <Zap size={20} className="text-white" />
                </div>
                <span className="text-xl font-bold">ironic</span>
              </div>

              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center gap-8 text-sm font-medium">
                <a href="#">HOME</a>
                <a href="#">ABOUT</a>
                <a href="#">FEATURES</a>
                <a href="#">ROADMAP</a>
                <a href="#">FAQ</a>
                <a href="#">INSIGHTS</a>
              </div>

              {/* Right Side */}
              <div className="flex items-center gap-4">
                {/* Button */}
                <button className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 rounded-lg text-sm">
                  <Play size={16} fill="white" />
                  TRY IT NOW
                </button>

                {/* Hamburger */}
                <button
                  className="lg:hidden flex flex-col gap-1"
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <span className="w-6 h-[2px] bg-white"></span>
                  <span className="w-6 h-[2px] bg-white"></span>
                  <span className="w-6 h-[2px] bg-white"></span>
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
              <div className="lg:hidden mt-4 flex flex-col gap-4 bg-black/90 backdrop-blur-md p-4 rounded-lg border border-gray-800">
                <a href="#">HOME</a>
                <a href="#">ABOUT</a>
                <a href="#">FEATURES</a>
                <a href="#">ROADMAP</a>
                <a href="#">FAQ</a>
                              <a href="#">INSIGHTS</a>
                              
              </div>
            )}
          </nav>
        </header>

        <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-16">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-16 sm:mb-24">
            <div>
              <div className="inline-flex items-center gap-2 bg-purple-600/20 border border-purple-600/30 px-4 py-2 rounded-full mb-6 text-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                A NEW SMART BLOCK CHAIN
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-8xl font-bold mb-6 sm:mb-8 leading-tight">
                Investing in
                
                thing backed
               
                by products
              </h1>

              <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg transition font-medium">
                  <FileText size={20} />
                  WHITEPAPER
                </button>
                <button className="flex items-center gap-2 bg-transparent border border-gray-700 hover:border-purple-600 px-6 py-3 rounded-lg transition font-medium">
                  <Zap size={20} />
                  PURCHASE TOKEN
                </button>
              </div>
            </div>

            <div className="relative hidden lg:flex justify-center items-center">
              <div className="relative w-96 h-96">
                <img
                  src={image1}
                  alt="center"
                  className="absolute top-1/2 left-1/2 w-96 h-96 object-cover 
             transform -translate-x-1/2 -translate-y-1/2 z-10"
                />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Token sales progress</h2>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <div className="text-gray-400 text-sm mb-1">TOTAL SOLD</div>
                  <div className="text-xl font-bold">3,499,000</div>
                </div>
                <div className="text-right">
                  <div className="text-gray-400 text-sm mb-1">RAISED</div>
                  <div className="text-xl font-bold">5,793 COIN</div>
                </div>
              </div>

              <div className="mb-6">
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 rounded-full"
                    style={{ width: "68%" }}
                  />
                </div>
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="text-gray-400">SOFT CAP</span>
                    <span className="ml-2 text-purple-400 font-medium">
                      57,000
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400">HARD CAP</span>
                    <span className="ml-2 text-purple-400 font-medium">
                      2,506,000
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="text-gray-400 text-sm mb-3">
                  Token sale ends in:
                </div>
                <div className="text-4xl sm:text-5xl font-bold tracking-wider">
                  48 : 15 : 57 : 30
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:shadow-lg hover:shadow-purple-500/50 px-6 py-4 rounded-lg transition font-medium">
                <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                  <Zap size={14} />
                </div>
                REGISTER & BUY TOKEN
              </button>
            </div>

            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold mb-6">Sales information</h2>

              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">
                    PUBLIC SALES START IN
                  </span>
                  <span className="font-medium">JANUARY 01, 2025</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">SALE ENDS</span>
                  <span className="font-medium">DECEMBER 30, 2026</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">TOKEN SUPPLY</span>
                  <span className="font-medium">469,000,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">
                    T. ALLOCATED FOR ICO
                  </span>
                  <span className="font-medium">269,000,000</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">HARD CAP</span>
                  <span className="font-medium">JANUARY 01, 2025</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">SOFT CAP</span>
                  <span className="font-medium">JANUARY 01, 2025</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-800">
                  <span className="text-gray-400 text-sm">TOKEN VALUE</span>
                  <span className="font-medium">JANUARY 01, 2025</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-400 text-sm">ACCEPTED</span>
                  <span className="font-medium text-blue-400">
                    ETH, BTC, BNB, CRT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}



export default HeroSection;
