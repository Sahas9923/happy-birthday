"use client";

import { Heart, Music2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative py-20 text-center overflow-hidden">

      <div className="absolute inset-0 bg-gradient-to-b from-pink-200 via-pink-100 to-pink-50"></div>

      <motion.img
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        src="/images/girl1.png"
        className="absolute left-8 top-40 w-48"
      />

      <motion.img
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        src="/images/girl2.png"
        className="absolute right-8 top-40 w-44"
      />

      <div className="relative z-10">

        <div className="flex justify-between px-10">

          <div className="flex items-center gap-2 text-pink-600 font-bold">
            <Heart fill="pink" size={18}/>
            For My Girl
          </div>

          <button className="bg-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 hover:scale-105 duration-300">
            <Music2 size={18}/>
            Play Our Song
          </button>

        </div>

        <h2 className="mt-16 text-6xl font-black text-pink-700">
          Happy 25th
        </h2>

        <h1 className="text-8xl font-black text-pink-500">
          Birthday
        </h1>

        <h3 className="mt-6 text-5xl font-bold text-pink-700">
          Thilini
        </h3>

        <div className="mt-10 inline-block bg-pink-200 rounded-full px-10 py-5 shadow-lg">

          <p className="text-2xl font-semibold text-pink-700">

            💗 Hey, it's your third birthday with me!

          </p>

        </div>

      </div>

    </section>
  );
}