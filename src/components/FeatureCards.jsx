"use client";

import { Heart, Gift, Camera, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const cards = [
  {
    icon: Heart,
    title: "You Mean The World",
    text: "Every day with you makes my life brighter and happier.",
  },
  {
    icon: Gift,
    title: "Today Is Yours",
    text: "I hope this birthday is as beautiful as your smile.",
  },
  {
    icon: Camera,
    title: "Beautiful Memories",
    text: "Every memory with you is my favorite memory.",
  },
  {
    icon: Sparkles,
    title: "Together as a Team",
    text: "Three birthdays together and many more to go.",
  },
];

export default function FeatureCards() {
  return (
    <section className="max-w-6xl mx-auto py-20 px-5">
      <div className="grid md:grid-cols-4 gap-6">
        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-white rounded-3xl shadow-lg p-8 text-center"
            >
              <Icon className="mx-auto text-pink-500" size={45} />

              <h2 className="mt-5 text-2xl font-bold text-pink-700">
                {card.title}
              </h2>

              <p className="mt-3 text-gray-600">{card.text}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}