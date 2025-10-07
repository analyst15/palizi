"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { FiMenu, FiX } from "react-icons/fi";
import heroImg from "@/assets/vr-woman.png";
import logo from "@/assets/palizi-logo.png";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    "Home",
    "About Us",
    "Corporate Wellness",
    "Business Accelerator Program",
    "Contact Us",
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-950 text-white">
      {/* ✅ Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-purple-950/70 backdrop-blur-lg shadow-[0_0_15px_rgba(255,105,180,0.3)]"
            : "bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center px-8 py-4">
          <Image
            src={logo}
            alt="Palizi Logo"
            width={100}
            height={100}
            className="object-contain"
            priority
          />

          <ul className="hidden md:flex gap-8 text-sm font-medium">
            {navItems.map((item) => (
              <li
                key={item}
                className="cursor-pointer transition-all duration-300 hover:text-pink-400 hover:drop-shadow-[0_0_8px_#ff69b4]"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl focus:outline-none"
            aria-label="Toggle Menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* ✅ Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full bg-purple-900/90 border-t border-purple-700 md:hidden flex flex-col items-center py-6 space-y-4 text-lg font-medium shadow-lg"
            >
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  onClick={() => setMenuOpen(false)}
                  className="hover:text-pink-400 hover:drop-shadow-[0_0_8px_#ff69b4]"
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ✅ Hero Section */}
      <section className="pt-28 grid md:grid-cols-2 items-center px-8 md:px-16 lg:px-24 py-12 gap-12">
        <div className="relative bg-purple-800/70 backdrop-blur-md p-8 max-w-lg futuristic-frame">
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            The{" "}
            <span className="text-white">future</span>{" "}
            is{" "}
            <span className="bg-gradient-to-r from-teal-400 to-purple-400 bg-clip-text text-transparent">
              here
            </span>
          </h1>
          <p className="text-gray-300 mt-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Quis
            ipsum suspendisse ultrices gravida.
          </p>
          <button className="mt-6 px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-md font-semibold transition-all shadow-lg hover:shadow-[0_0_20px_#ff69b4]">
            START NOW
          </button>
        </div>

        <div className="relative futuristic-frame overflow-hidden max-w-xl">
          <Image
            src={heroImg}
            alt="VR Woman"
            className="object-cover w-full h-full"
            width={600}
            height={600}
          />
        </div>
      </section>

      {/* ✅ About Us Section */}
      <section
        id="about"
        className="py-20 px-8 md:px-16 lg:px-24 bg-purple-950/60 backdrop-blur-md border-t border-purple-800"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-extrabold text-center text-pink-400 drop-shadow-[0_0_15px_#ff69b4]"
          >
            About Us
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-300 leading-relaxed text-lg"
          >
            <span className="text-pink-400 font-semibold">Palizi Capital</span> is a
            boutique investment firm leveraging deep industry expertise and
            innovative strategies to fuel business transformation, growth, and
            long-term value creation.
          </motion.p>

          {/* ✅ What We Do Section */}
          <div className="mt-16 space-y-6">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl font-bold text-pink-400 drop-shadow-[0_0_10px_#ff69b4]"
            >
              What We Do
            </motion.h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mt-8">
              {[
                {
                  title: "Private Equity",
                  desc: "We partner with growth-oriented and established businesses to unlock value and drive performance.",
                },
                {
                  title: "Alternative Asset Management",
                  desc: "Palizi provides tailored investment solutions across private equity, credit, and multi-asset strategies.",
                },
                {
                  title: "Real Estate",
                  desc: "We target high-potential opportunities delivering strong, risk-adjusted returns.",
                },
                {
                  title: "Startup Acceleration & Venture Capital",
                  desc: "Our accelerator and early-stage programs empower innovative startups with funding, mentorship, and strategic resources.",
                },
              ].map((area, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="p-6 bg-purple-800/60 rounded-2xl border border-purple-700 shadow-lg hover:shadow-[0_0_20px_#ff69b4] transition-all duration-300"
                >
                  <h4 className="text-2xl font-bold text-pink-400 mb-3">
                    {area.title}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {area.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ✅ Contact Us Section */}
      <section
        id="contact"
        className="py-24 px-8 md:px-16 lg:px-24 bg-purple-950 border-t border-purple-800 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-pink-400 mb-6 drop-shadow-[0_0_15px_#ff69b4]"
        >
          Get in Touch — Let’s Grow Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-300 leading-relaxed text-lg max-w-4xl mx-auto mb-12"
        >
          At the core of our business is a commitment to building lasting
          partnerships. We collaborate closely with our partners to develop
          solutions that drive long-term value and meaningful impact. Through our
          global reach, deep industry expertise, and diverse perspectives, we’ve
          earned trust and credibility—delivering better solutions and helping build
          better businesses. By leveraging the full strength of our platform in
          every investment, we unlock new opportunities, accelerate transformation,
          and foster innovation.
          <br />
          <br />
          At Palizi Capital, we don’t just invest in businesses — we transform them.
          Whether you’re an investor, founder, or executive, join us as we build the
          future of sustainable growth, innovation, and value creation.
          <br />
          <br />
          <span className="italic text-pink-400 font-semibold">
            Palizi — Cultivating Businesses That Thrive...
          </span>
        </motion.p>

        {/* ✅ Contact Info */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-3 text-gray-300"
        >
          <p>
            Email:{" "}
            <a
              href="mailto:info@palizicapital.com"
              className="text-pink-400 hover:underline"
            >
              info@palizicapital.com
            </a>
          </p>
          <p>
            Phone:{" "}
            <a href="tel:+1234567890" className="text-pink-400 hover:underline">
              +1 234 567 890
            </a>
          </p>
          <button className="mt-6 px-8 py-3 bg-pink-600 hover:bg-pink-700 rounded-md font-semibold transition-all shadow-lg hover:shadow-[0_0_20px_#ff69b4]">
            Let’s Connect
          </button>
        </motion.div>
      </section>

      {/* ✅ Floating Social Icons */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 flex flex-col gap-5 text-2xl">
        {[FaInstagram, FaFacebookF, FaTwitter, FaWhatsapp].map((Icon, i) => (
          <motion.a
            key={i}
            whileHover={{
              scale: 1.2,
              textShadow: "0 0 10px #ff69b4",
              color: "#ff69b4",
            }}
            href="#"
            className="transition-all"
          >
            <Icon />
          </motion.a>
        ))}
      </div>
    </main>
  );
}
