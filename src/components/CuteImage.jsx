"use client";

import { motion } from "framer-motion";

export default function CuteImage({ src }) {
  return (
    <motion.img
      src={src}
      whileHover={{
        rotate: 5,
        scale: 1.1,
      }}
      transition={{ duration: 0.4 }}
      className="drop-shadow-2xl"
    />
  );
}