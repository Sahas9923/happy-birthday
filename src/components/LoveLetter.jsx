"use client";

import { motion } from "framer-motion";

export default function LoveLetter() {

  return (

    <motion.section

      initial={{opacity:0,y:80}}

      whileInView={{opacity:1,y:0}}

      transition={{duration:1}}

      className="max-w-6xl mx-auto mt-10 bg-white rounded-3xl shadow-xl p-10 grid md:grid-cols-2 gap-10"

    >

      <img
        src="images/girl3.png"
        className="w-80 mx-auto"
      />

      <div>

        <h2 className="text-4xl font-bold text-pink-700 mb-6">

          My Dearest Thilini ❤️

        </h2>

        <p className="text-gray-700 leading-9 text-lg">

          Happy 25th Birthday, my love.

          Thank you for making every day brighter,
          every smile warmer,
          and every dream more beautiful.

          Three birthdays together,
          countless memories,
          and forever still isn't enough with you.

          You are my happiness,
          my peace,
          and the greatest blessing in my life.

          I love you today,
          tomorrow,
          and forever.

        </p>

        <h3 className="mt-8 text-3xl text-pink-600 font-bold">

          Yours Sahas ❤️

        </h3>

      </div>

    </motion.section>

  );

}