"use client";

import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 text-center">

      <img
        src="/images/girl4.png"
        className="w-56 mx-auto"
        alt="Cute Girl"
      />

      <h2 className="text-5xl font-bold text-pink-700 mt-8">
        Enjoy Your Day, My Love ❤️
      </h2>

      <p className="mt-6 text-gray-600 text-xl">
        Happy 25th Birthday, Thilini
      </p>

      <button className="mt-10 bg-pink-500 text-white px-8 py-4 rounded-full shadow-lg hover:scale-105 duration-300 flex items-center gap-3 mx-auto">
        <Heart fill="white" />
        I Love You 
      </button>

      <p className="mt-10 text-gray-500">
        Made with ❤️ just for Thilini
      </p>

    </footer>
  );
}