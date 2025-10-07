"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import heroImg from "@/assets/vr-woman.png"; // Replace with a relevant image

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-950 to-purple-900 text-white pt-28 px-8 md:px-16 lg:px-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text">
          About Us
        </h1>
        <p className="text-gray-300 mt-4 text-lg max-w-3xl mx-auto">
          Empowering innovation, wellness, and growth through technology and purpose.
        </p>
      </motion.div>

      {/* Content Section */}
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Left Side - Text */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="futuristic-frame bg-purple-800/60 backdrop-blur-md p-8 rounded-xl"
        >
          <h2 className="text-3xl font-bold text-pink-400 mb-4">
            Who We Are
          </h2>
          <p className="text-gray-300 leading-relaxed">
            At <span className="text-pink-400 font-semibold">Palizi</span>, we blend creativity,
            technology, and human potential to unlock a better future. We work with organizations
            and individuals to accelerate business success while nurturing corporate wellness and
            mental resilience in the digital age.
          </p>

          <p className="text-gray-300 mt-4 leading-relaxed">
            From immersive training experiences to transformative business programs, our mission is
            to redefine how people grow, lead, and innovate. Every initiative we run reflects our
            belief that technology should amplify human well-being — not replace it.
          </p>

          <button className="mt-8 px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-md font-semibold transition-all shadow-lg hover:shadow-[0_0_20px_#ff69b4]">
            Explore Our Programs
          </button>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative futuristic-frame overflow-hidden max-w-xl mx-auto"
        >
          <Image
            src={heroImg}
            alt="About Palizi"
            className="object-cover w-full h-full opacity-90"
            width={600}
            height={600}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-purple-950/60 to-transparent"></div>
        </motion.div>
      </div>
    </main>
  );
}
