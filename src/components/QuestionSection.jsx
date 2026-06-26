"use client";

import { useState } from "react";
import Confetti from "react-confetti";

export default function QuestionSection() {
  const [show, setShow] = useState(false);

  return (
    <section className="py-20 px-5">

      {show && <Confetti recycle={false} />}

      <div className="max-w-4xl mx-auto bg-pink-200 rounded-3xl p-10 text-center">

        <h2 className="text-5xl font-bold text-pink-700">
          A Little Question ❤️
        </h2>

        <p className="mt-5 text-xl">
          How much do you mean to me?
        </p>

        <div className="grid md:grid-cols-2 gap-5 mt-10">

          <button
            className="bg-white rounded-xl py-4 shadow hover:bg-pink-100"
          >
            🌙 To the Moon
          </button>

          <button
            className="bg-white rounded-xl py-4 shadow hover:bg-pink-100"
          >
            ⭐ More than Stars
          </button>

          <button
            className="bg-white rounded-xl py-4 shadow hover:bg-pink-100"
          >
            💖 To Infinity
          </button>

          <button
            onClick={() => setShow(true)}
            className="bg-pink-500 text-white rounded-xl py-4 shadow hover:bg-pink-600"
          >
            🥰 All of the Above
          </button>

        </div>

        {show && (
          <div className="mt-10 text-3xl font-bold text-pink-700">
            ❤️ Correct! I Love You ❤️
          </div>
        )}

      </div>
    </section>
  );
}