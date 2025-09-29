import { motion } from "framer-motion";

function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-12 py-20 bg-gradient-to-b from-black to-gray-900 text-white">
      {/* Left: Hero Text */}
      <div className="max-w-lg">
        <h1 className="text-5xl font-extrabold text-yellow-400 mb-4">
          Trade $WLFI
        </h1>
        <p className="text-gray-300 text-lg">
          Use $WLFI to exchange into other cryptocurrencies and vice versa.
        </p>

        {/* Placeholder for coin animation */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          className="mt-12 w-40 h-40 bg-yellow-500 rounded-full shadow-lg flex items-center justify-center"
        >
          <span className="font-bold">WLFI</span>
        </motion.div>
      </div>

      {/* Right: Exchange Card */}
      <div className="bg-gray-800/70 border border-gray-600 rounded-2xl p-6 w-full max-w-sm mt-12 md:mt-0 shadow-xl">
        <h2 className="text-lg font-semibold mb-4">Exchange</h2>
        <div className="mb-4">
          <label className="text-sm">You sell</label>
          <input
            type="number"
            placeholder="0.00"
            className="w-full p-2 rounded-lg bg-black/50 border border-gray-700 text-white mt-1"
          />
        </div>
        <div className="mb-6">
          <label className="text-sm">You receive</label>
          <input
            type="number"
            placeholder="0.00"
            className="w-full p-2 rounded-lg bg-black/50 border border-gray-700 text-white mt-1"
          />
        </div>
        <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 rounded-lg shadow-md">
          Connect Wallet
        </button>
      </div>
    </div>
  );
}

export default Hero;
