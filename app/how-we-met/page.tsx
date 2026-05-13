"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HowWeMet() {
  return (
    <main className="min-h-screen px-6 py-20 bg-transparent">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-5xl mx-auto"
      >

        <div className="text-center mb-24">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl text-[#3b2f2f] mb-6"
          >
            Article I
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-3xl md:text-5xl italic text-[#5a4634]"
          >
            The Origin of Us
          </motion.h2>

        </div>

        <div className="relative border-l-4 border-[#3b2f2f] ml-4 md:ml-12 space-y-24">

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="pl-10"
          >
            <h3 className="text-3xl md:text-4xl mb-4 text-[#3b2f2f]">
              January 2024
            </h3>

            <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
              At Singhania School, Thane...
            </p>

            <p className="text-lg md:text-xl italic mt-4 text-[#6d5844]">
              A message appeared on my birthday.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="pl-10"
          >
            <h3 className="text-3xl md:text-4xl mb-4 text-[#3b2f2f]">
              Initial Negotiations
            </h3>

            <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
              Proposal initially denied by the opposition.
            </p>

            <p className="text-lg md:text-xl italic mt-4 text-[#6d5844]">
              Yet diplomatic discussions continued for six months.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="pl-10"
          >
            <h3 className="text-4xl md:text-6xl mb-6 text-[#3b2f2f]">
              20 May 2024
            </h3>

            <p className="text-3xl md:text-5xl italic text-[#5a4634]">
              Treaty Ratified.
            </p>
          </motion.div>

        </div>

        <div className="flex justify-center gap-6 mt-24 flex-wrap">

          <Link href="/">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Preamble
            </button>
          </Link>

          <Link href="/fundamental-rights">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Fundamental Rights
            </button>
          </Link>

        </div>

      </motion.div>

    </main>
  );
}