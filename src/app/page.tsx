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

  // Detect scroll position for navbar blur effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-950 text-white">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-purple-950/70 backdrop-blur-lg shadow-[0_0_15px_rgba(255,105,180,0.3)]"
            : "bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center px-8 py-4">
          <div className="flex items-center gap-3">
            <Image
              src={logo}
              alt="Palizi Logo"
              width={100}
              height={100}
              className="object-contain"
              priority
            />
          </div>

          {/* Desktop Nav */}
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

        {/* Mobile Menu (Animated) */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="w-full bg-purple-900/90 border-t border-purple-700 md:hidden flex flex-col items-center py-6 space-y-4 text-lg font-medium shadow-lg"
            >
              {navItems.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="hover:text-pink-400 hover:drop-shadow-[0_0_8px_#ff69b4]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-28 grid md:grid-cols-2 items-center px-8 md:px-16 lg:px-24 py-12 gap-12">
        {/* Left Side */}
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

        {/* Right Side */}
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

      {/* Social Icons */}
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
            aria-label="Social Link"
          >
            <Icon />
          </motion.a>
        ))}
      </div>
    </main>
  );
}
