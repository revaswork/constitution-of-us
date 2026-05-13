"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function TwentyFirstAmendment() {
  return (
    <main className="min-h-screen px-6 py-20">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-5xl mx-auto text-center"
      >

        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-8xl text-[#3b2f2f] mb-10"
        >
          The Twenty-First Amendment
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-2xl md:text-4xl italic text-[#5a4634] mb-20"
        >
          Ratified in Honor of Iklavya Dev
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-10"
        >

          <p className="text-xl md:text-3xl leading-relaxed text-[#5a4634]">
            Recognizing twenty-one years of intelligence,
            kindness, patience, history rants,
            dramatic parliamentary speeches,
            emotional support,
            and an unreasonable ability
            to become home to another person.
          </p>

          <p className="text-xl md:text-3xl leading-relaxed text-[#5a4634]">
            The nation hereby acknowledges
            that the world became significantly better
            on the day you were born.
          </p>

          <p className="text-xl md:text-3xl leading-relaxed text-[#5a4634]">
            Thank you for existing exactly as you are.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-32 space-y-8"
        >

          <h2 className="text-4xl md:text-6xl text-[#3b2f2f]">
            A Personal Declaration
          </h2>

          <p className="text-xl md:text-3xl leading-relaxed text-[#5a4634] italic">
            Dear Iku Dev,
          </p>

          <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
            I love you the mosttt.
            <br /><br />
            You have changed me in the best possible wayyyyyy
            and I am genuinely so proud of who you are.
          </p>

          <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
            Every single person who knows you knows
            how extremely talented you are.
            I really want you to believe in yourself
            the way everyone else already believes in you.
          </p>

          <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
            Happy 21st birthday to the boy
            who scores 9.9 even after studying
            fifteen minutes before exams,
            wins countless MUNs,
            makes everyone proud,
            and still somehow remains so grounded.
          </p>

          <p className="text-xl md:text-2xl leading-relaxed text-[#5a4634]">
            You are going to achieve everything you want.
            I know it.
          </p>

          <p className="text-2xl md:text-4xl italic text-[#3b2f2f] mt-10">
            Love,
            <br />
            Gaybaa
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24"
        >

          <h2 className="text-4xl md:text-6xl text-[#3b2f2f] mb-8">
            Official Declaration
          </h2>

          <p className="text-2xl md:text-4xl italic text-[#5a4634] leading-relaxed">
            By unanimous emotional vote,
            this day is hereby declared
            a permanent national holiday.
          </p>

        </motion.div>

        <div className="flex justify-center gap-6 mt-24 flex-wrap">

          <Link href="/archives">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              National Archives
            </button>
          </Link>

          <Link href="/">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Return to Preamble
            </button>
          </Link>

        </div>

      </motion.div>

    </main>
  );
}