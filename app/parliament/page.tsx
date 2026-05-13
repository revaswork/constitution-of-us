"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const debates = [
  {
    issue: "Where to Eat",
    government: "Anything is fine.",
    opposition: "No not there.",
  },
  {
    issue: "Sleeping Time",
    government: "Sleep early.",
    opposition: "3 AM discussions are necessary.",
  },
  {
    issue: "Who Won the Argument",
    government: "Obviously me.",
    opposition: "Historically inaccurate statement.",
  },
  {
    issue: "Spam Reels",
    government: "Please stop.",
    opposition: "National emergency if not shared.",
  },
  {
    issue: "MUN Preparation",
    government: "Relax a little.",
    opposition: "The committee demands preparation.",
  },
  {
    issue: "National Clarification Bill",
    government: "Stop thinking Cleon is my boyfriend.",
    opposition:
      "The nation officially recognizes Iklavya Dev as the supreme authority of my heart.",
  },
  {
    issue: "Confidence Motion",
    government: "Stop thinking you are not doing enough.",
    opposition:
      "Current evidence strongly suggests you are already on the right track.",
  },
  {
    issue: "Self Belief Resolution",
    government: "Motion introduced to doubt oneself.",
    opposition:
      "Resolution rejected. The nation demands belief in yourself.",
  },
];

export default function ParliamentPage() {
  return (
    <main className="min-h-screen px-6 py-20">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-7xl mx-auto"
      >

        <div className="text-center mb-20">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl text-[#3b2f2f] mb-6"
          >
            Parliamentary Sessions
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-2xl md:text-3xl italic text-[#5a4634]"
          >
            Official Records of Relationship Debates
          </motion.p>

        </div>

        <div className="overflow-x-auto border-2 border-[#3b2f2f] bg-[#f8ecd4] shadow-2xl">

          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-[#3b2f2f] text-[#f5e6c8]">

                <th className="p-6 text-2xl border border-[#f5e6c8]">
                  Issue
                </th>

                <th className="p-6 text-2xl border border-[#f5e6c8]">
                  Government
                </th>

                <th className="p-6 text-2xl border border-[#f5e6c8]">
                  Opposition
                </th>

              </tr>

            </thead>

            <tbody>

              {debates.map((debate, index) => (
                <motion.tr
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.8 }}
                  className="hover:bg-[#efe0c2] transition-all duration-300"
                >

                  <td className="p-6 text-xl border border-[#3b2f2f] text-[#3b2f2f]">
                    {debate.issue}
                  </td>

                  <td className="p-6 text-lg border border-[#3b2f2f] text-[#5a4634]">
                    {debate.government}
                  </td>

                  <td className="p-6 text-lg border border-[#3b2f2f] text-[#5a4634]">
                    {debate.opposition}
                  </td>

                </motion.tr>
              ))}

            </tbody>

          </table>

        </div>

        <div className="flex justify-center gap-6 mt-24 flex-wrap">

          <Link href="/">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Preamble
            </button>
          </Link>

          <Link href="/how-we-met">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Article I
            </button>
          </Link>

          <Link href="/fundamental-rights">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Fundamental Rights
            </button>
          </Link>

          <Link href="/directive-principles">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Directive Principles
            </button>
          </Link>

        </div>

      </motion.div>

    </main>
  );
}