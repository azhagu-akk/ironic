
import image from "../assets/Container (1).png";

export default function ICOSummary() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Animated background particles */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() * 2 + 1 + "px",
              height: Math.random() * 2 + 1 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animation: `twinkle ${Math.random() * 3 + 2}s infinite`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.5; }
        }
      `}</style>

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start pb-20">
          {/* Left side - Product image */}
          <div className="flex items-center justify-center">
            <img
              src={image}
              alt="Product"
              className="w-full max-w-sm object-contain drop-shadow-2xl"
            />
          </div>

          {/* Right side - Token Summary */}
          <div className="flex flex-col justify-center ">
            {/* Header */}
            <div>
              <div className="text-cyan-400 text-sm font-semibold mb-2 flex items-center gap-2">
                <span className="text-lg">▶</span>
                <span>SUMMARY OF ICO</span>
              </div>
              <h1 className="text-5xl font-bold pb-12">
                Token allocation summary
              </h1>
            </div>

            {/* Token Breakdown */}
            <div className="space-y-6 border-l-2 border-cyan-400 pl-6">
              {[
                { label: "Token Offer", value: 40 },
                { label: "UTO Bounties", value: 10 },
                { label: "UTO Community Reserve", value: 35 },
                { label: "UTO Community Building", value: 15 },
              ].map((item, i) => (
                <div
                  key={i}
                  className="pb-4 border-b border-gray-700 last:border-none"
                >
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">{item.label}</span>
                    <span className="text-cyan-400 font-semibold">
                      {item.value}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-cyan-400 rounded-full"
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Percentage Cards */}
        <div className="grid grid-cols-3 gap-4 max-w-5xl mx-auto">
          <div className="border border-gray-700 rounded-lg p-6 text-center hover:border-cyan-400 transition">
            <p className="text-cyan-400 text-xs font-semibold mb-3">
              PRE-SALES
            </p>
            <p className="text-5xl font-bold mb-3">25%</p>
            <p className="text-gray-400 text-xs">EARLY-BONUS</p>
          </div>
          <div className="border border-gray-700 rounded-lg p-6 text-center hover:border-cyan-400 transition">
            <p className="text-cyan-400 text-xs font-semibold mb-3">
              ICO SALES:WEEK 1
            </p>
            <p className="text-5xl font-bold mb-3">15%</p>
            <p className="text-gray-400 text-xs">EARLY-BONUS</p>
          </div>
          <div className="border border-gray-700 rounded-lg p-6 text-center hover:border-cyan-400 transition">
            <p className="text-cyan-400 text-xs font-semibold mb-3">
              ICO SALES:WEEK 2
            </p>
            <p className="text-5xl font-bold mb-3">1%</p>
            <p className="text-gray-400 text-xs">EARLY-BONUS</p>
          </div>
        </div>

        {/* Purchase Button */}
        <div className="flex justify-center pt-4">
          <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-8 rounded-full flex items-center gap-2 transition transform hover:scale-105">
            <span className="text-lg">◉</span>
            <span>PURCHASE NOW</span>
          </button>
        </div>
      </div>
    </div>
  );
}
