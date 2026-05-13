"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Particles from "../components/Particles";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">

      <Particles />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#00000010]" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5 }}
        className="text-center max-w-5xl relative z-10"
      >

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="text-lg md:text-2xl italic text-[#6d5844] mb-6"
        >
          Celebrating the Twenty-First Year of
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, letterSpacing: "0.3em" }}
          animate={{ opacity: 1, letterSpacing: "0.08em" }}
          transition={{ duration: 2 }}
          className="text-4xl md:text-6xl text-[#5a4634] mb-10"
        >
          IKLAVYA DEV
        </motion.h2>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.5em" }}
          animate={{ opacity: 1, letterSpacing: "0.05em" }}
          transition={{ duration: 2 }}
          className="text-6xl md:text-8xl font-bold text-[#3b2f2f] mb-8"
        >
          WE, THE PEOPLE
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="text-xl md:text-3xl text-[#5a4634] leading-relaxed mb-6"
        >
          Having survived endless debates, emotional parliamentary
          sessions, diplomatic negotiations,
          and historical levels of attachment...
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1.5 }}
          className="italic text-lg md:text-2xl text-[#6d5844] mb-12"
        >
          hereby celebrate the boy who accidentally became
          my favorite person, greatest comfort,
          and most successful diplomatic mission.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1.5 }}
          className="text-base md:text-xl text-[#5a4634] mb-16"
        >
          Ratified in honor of his 21st birthday.
        </motion.p>

        <Link href="/how-we-met">
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 0px 25px rgba(59,47,47,0.3)",
            }}
            className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300"
          >
            Enter the Archives
          </motion.button>
        </Link>

      </motion.div>

    </main>
  );
}