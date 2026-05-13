"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const memories = [
  {
    image: "/images/photo1.jpeg",
    caption: "Classified relationship evidence.",
  },
  {
    image: "/images/photo2.jpeg",
    caption: "Diplomatic meeting between two nations.",
  },
  {
    image: "/images/photo3.jpeg",
    caption: "Official comfort archive.",
  },
  {
    image: "/images/photo4.jpeg",
    caption: "Historical moment preserved permanently.",
  },
];

export default function ArchivesPage() {
  return (
    <main className="min-h-screen px-6 py-20">

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="max-w-7xl mx-auto"
      >

        <div className="text-center mb-24">

          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-7xl text-[#3b2f2f] mb-6"
          >
            National Archives
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-2xl md:text-3xl italic text-[#5a4634]"
          >
            Preserved Records of Us
          </motion.p>

        </div>

        <div className="grid md:grid-cols-2 gap-12">

          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#f8ecd4] border-2 border-[#3b2f2f] p-4 shadow-2xl"
            >

              <div className="relative w-full h-[400px] overflow-hidden">

                <Image
                  src={memory.image}
                  alt="memory"
                  fill
                  className="object-cover"
                />

              </div>

              <p className="text-xl italic text-center mt-6 text-[#5a4634]">
                {memory.caption}
              </p>

            </motion.div>
          ))}

        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mt-32 mb-32"
        >

          <h2 className="text-5xl md:text-7xl text-[#3b2f2f] mb-10">
            National Celebration Day
          </h2>

          <p className="text-3xl md:text-5xl italic text-[#5a4634] mb-8">
            Happy 21st Birthday, Iklavya Dev.
          </p>

          <p className="text-xl md:text-2xl leading-relaxed text-[#6d5844] max-w-4xl mx-auto">
            Today marks the annual celebration of the boy who somehow became
            my favorite person, safest place, greatest comfort,
            and most successful diplomatic mission.
          </p>

          <p className="text-xl md:text-2xl leading-relaxed text-[#6d5844] max-w-4xl mx-auto mt-8">
            Thank you for every debate, every late-night conversation,
            every moment of understanding,
            and every version of yourself that made this constitution possible.
          </p>

          <p className="text-lg md:text-xl italic text-[#5a4634] mt-10">
            Observed as a national holiday by one emotionally attached citizen.
          </p>

        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-center mt-32"
        >

          <h2 className="text-4xl md:text-6xl text-[#3b2f2f] mb-8">
            Final Amendment
          </h2>

          <p className="text-2xl md:text-3xl italic leading-relaxed text-[#5a4634] max-w-4xl mx-auto">
            No constitution is ever truly complete.
            <br />
            Ours continues to evolve with every memory,
            every argument, every laugh,
            and every moment you become home to me.
          </p>

        </motion.div>

        <div className="flex justify-center gap-6 mt-24 flex-wrap">

          <Link href="/">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Preamble
            </button>
          </Link>

          <Link href="/directive-principles">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Directive Principles
            </button>
          </Link>

          <Link href="/twenty-first-amendment">
            <button className="border-2 border-[#3b2f2f] px-8 py-4 text-lg hover:bg-[#3b2f2f] hover:text-[#f5e6c8] transition-all duration-300">
              Twenty-First Amendment
            </button>
          </Link>

        </div>

      </motion.div>

    </main>
  );
}