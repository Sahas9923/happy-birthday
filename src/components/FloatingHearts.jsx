"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 35 }, (_, i) => ({
      id: i,
      size: 12 + Math.random() * 16,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 5 + Math.random() * 4,
      delay: Math.random() * 5,
      opacity: 0.25 + Math.random() * 0.35,
      color: [
        "#ff5c8d",
        "#ff7aa2",
        "#ff8fb8",
        "#ffc0cb",
      ][Math.floor(Math.random() * 4)],
    }));

    setHearts(generated);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          size={heart.size}
          fill={heart.color}
          color={heart.color}
          className="heart-float absolute"
          style={{
            left: `${heart.left}%`,
            top: `${heart.top}%`,
            opacity: heart.opacity,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        />
      ))}
    </div>
  );
}