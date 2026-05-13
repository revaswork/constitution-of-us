"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const rights = [
  {
    article: "Article 1",
    title: "Right to Historical Rants",
    description:
      "The boyfriend shall possess unrestricted freedom to discuss wars, treaties, empires, constitutions, and random geopolitical events at any given hour.",
  },
  {
    article: "Article 2",
    title: "Freedom of MUN Speeches",
    description:
      "Lengthy opening speeches, aggressive diplomacy, and over-dramatic committee debates shall remain constitutionally protected.",
  },
  {
    article: "Article 3",
    title: "Protection from Ignoring",
    description:
      "No message sent with emotional importance shall remain unseen beyond a reasonable time limit.",
  },
  {
    article: "Article 4",
    title: "Right to Comfort",
    description:
      "The boyfriend shall always remain an officially recognized comfort place during difficult parliamentary sessions of life.",
  },
  {
    article: "Article 5",
    title: "Right to Spam Reels",
    description:
      "Sending 43 reels consecutively shall not constitute a criminal offense under this relationship.",
  },
  {
    article: "Article 6",
    title: "Treaty of Switzerland",
    description:
      "Future diplomatic missions to Switzerland shall remain under active consideration by both parties.",
  },
];

export default function FundamentalRights() {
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
            Fundamental Rights
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-2xl md:text-3xl italic text-[#5a4634]"
          >
            Constitutionally Guaranteed Boyfriend Privileges
          </motion.p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {rights.map((right, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              whileHover={{
                scale: 1.03,
                rotate: 1,
              }}
              className="bg-[#f8ecd4] border-2 border-[#3b2f2f] p-8 shadow-xl rounded-sm"
            >

              <h2 className="text-2xl mb-4 text-[#3b2f2f]">
                {right.article}
              </h2>

              <h3 className="text-3xl mb-6 italic text-[#5a4634]">
                {right.title}
              </h3>

              <p className="text-lg leading-relaxed text-[#6d5844]">
                {right.description}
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

          <Link href="/how-we-met">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Article I
            </button>
          </Link>

          <Link href="/parliament">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Parliament Sessions
            </button>
          </Link>

        </div>

      </motion.div>

    </main>
  );
}