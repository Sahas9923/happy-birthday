"use client";

import { useEffect, useState } from "react";

export default function CelebrationPetals() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    const p = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 3,
      size: 8 + Math.random() * 12,
      color: [
        "#ff69b4",
        "#ff1493",
        "#ffd700",
        "#87ceeb",
        "#98fb98",
        "#ffa07a",
      ][Math.floor(Math.random() * 6)],
    }));

    setPetals(p);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[999]">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="celebration-petal"
          style={{
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size,
            background: petal.color,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
          }}
        />
      ))}
    </div>
  );
}