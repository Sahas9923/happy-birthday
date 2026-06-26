"use client";

import { Heart, Music2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-pink-200 via-pink-100 to-pink-50 min-h-screen">

      {/* Top Navigation */}
      <div className="relative z-20 flex items-center justify-between px-6 lg:px-10 py-6">

        <div className="flex items-center gap-2 text-pink-600 font-bold text-lg">
          <Heart fill="#ec4899" size={18} />
          <span>For My Girl</span>
        </div>

        <button className="bg-white rounded-full shadow-lg px-5 py-3 flex items-center gap-2 hover:scale-105 duration-300">
          <Music2 size={18} />
          <span className="hidden sm:block">Play Our Song</span>
        </button>

      </div>

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto h-[80vh] flex items-center justify-center">

        {/* LEFT IMAGE (Desktop) */}
        <motion.img
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          src="/images/girl1.png"
          alt=""
          className="hidden md:block absolute left-6 lg:left-10 top-1/2 -translate-y-1/2 w-60 lg:w-72"
        />

        {/* RIGHT IMAGE (Desktop) */}
        <motion.img
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          src="/images/girl2.png"
          alt=""
          className="hidden md:block absolute right-6 lg:right-10 top-1/2 -translate-y-1/2 w-56 lg:w-64"
        />

        {/* CENTER */}
        <div className="relative z-10 text-center max-w-3xl px-6">

          {/* Mobile Images */}
          <div className="flex md:hidden justify-center gap-6 mb-8">

            <img
              src="/images/girl1.png"
              alt=""
              className="w-32"
            />

            <img
              src="/images/girl2.png"
              alt=""
              className="w-32"
            />

          </div>

          <motion.h2
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-black text-pink-700 text-4xl sm:text-5xl md:text-6xl"
          >
            Happy 25th
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="font-black text-pink-500 leading-none text-6xl sm:text-7xl md:text-8xl lg:text-9xl"
          >
            Birthday
          </motion.h1>

          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-pink-700"
          >
            Thilini
          </motion.h3>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-10 inline-flex items-center bg-pink-200 rounded-full px-6 md:px-10 py-4 md:py-5 shadow-xl"
          >
            <p className="text-pink-700 font-semibold text-base sm:text-lg md:text-2xl text-center">
              💖 Hey, it's your third birthday with me!
            </p>
          </motion.div>

        </div>

      </div>

    </section>
  );
}