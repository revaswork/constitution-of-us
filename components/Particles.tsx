"use client";

import { motion } from "framer-motion";

export default function Particles() {
  const particles = Array.from({ length: 25 });

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">

      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{
            opacity: 0,
            y: Math.random() * 1000,
            x: Math.random() * 1500,
          }}
          animate={{
            opacity: [0, 0.4, 0],
            y: [null, -200],
          }}
          transition={{
            duration: 10 + Math.random() * 10,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
          className="absolute w-2 h-2 bg-[#ffffff] rounded-full blur-sm"
        />
      ))}

    </div>
  );
}