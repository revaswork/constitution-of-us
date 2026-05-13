"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const principles = [
  {
    title: "The Switzerland Directive",
    text: "Both parties shall actively pursue future diplomatic missions to Switzerland at the earliest constitutional opportunity.",
  },
  {
    title: "The Peace Agreement",
    text: "No argument shall remain unresolved without eventual laughter, comfort, and mutual understanding.",
  },
  {
    title: "The Late Night Clause",
    text: "Important conversations after midnight shall continue to hold emotional and historical significance.",
  },
  {
    title: "The Academic Support Act",
    text: "Both parties shall continue motivating each other during stressful academic and parliamentary crises.",
  },
  {
    title: "The Comfort Principle",
    text: "Home shall no longer be treated as a place, but as a person.",
  },
  {
    title: "The Forever Amendment",
    text: "This constitution shall evolve continuously through memories, growth, and love.",
  },
];

export default function DirectivePrinciples() {
  return (
    <main className="min-h-screen px-6 py-20">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-6xl mx-auto"
      >

        <div className="text-center mb-24">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl text-[#3b2f2f] mb-6"
          >
            Directive Principles
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-2xl md:text-3xl italic text-[#5a4634]"
          >
            Guiding Principles for the Future of Us
          </motion.p>

        </div>

        <div className="space-y-12">

          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="border-l-4 border-[#3b2f2f] pl-8 py-4"
            >

              <h2 className="text-3xl md:text-4xl mb-4 text-[#3b2f2f]">
                {principle.title}
              </h2>

              <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
                {principle.text}
              </p>

            </motion.div>
          ))}

        </div>

        <div className="flex justify-center gap-6 mt-24 flex-wrap">

          <Link href="/">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Preamble
            </button>
          </Link>

          <Link href="/parliament">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Parliament
            </button>
          </Link>

          <Link href="/archives">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              National Archives
            </button>
          </Link>

        </div>

      </motion.div>

    </main>
  );
}