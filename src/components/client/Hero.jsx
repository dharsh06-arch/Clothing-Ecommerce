"use client"; // Required for Framer Motion in Next.js App Router

import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  // Animation Variants for staggered text fading
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="relative min-h-screen w-full bg-[#0B0F12] flex items-center justify-center overflow-hidden font-sans">
      {/* Background Decorative Ambient Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-900/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-amber-900/10 blur-[120px] pointer-events-none" />

      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop"
          alt="Premium Fashion Collection"
          className="w-full h-full object-cover object-center"
        />
        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F12] via-[#0B0F12]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F12]/90 via-[#0B0F12]/40 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-20 pb-24 md:py-32">
        <motion.div
          className="max-w-3xl text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 bg-emerald-950/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-emerald-500/30 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-xs font-semibold tracking-[0.2em] uppercase">
              Autumn / Winter '26
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-8xl font-light tracking-tight text-white leading-[1.05] mb-8"
          >
            ELEVATE YOUR <br />
            <span className="font-serif italic font-normal bg-gradient-to-r from-emerald-200 via-amber-200 to-emerald-400 bg-clip-text text-transparent">
              Style Essence
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl text-gray-400 font-light leading-relaxed mb-12 max-w-xl"
          >
            A curated capsule of premium, New-Age tailored fashion for the bold.
            Experience high-end textile craftsmanship designed to endure.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          >
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#34d399" }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="group relative px-8 py-4 bg-emerald-500 text-slate-950 font-medium text-sm tracking-widest rounded-none shadow-lg shadow-emerald-950/50 w-full sm:w-auto"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                EXPLORE THE SHOP <span>→</span>
              </span>
            </motion.button>

            <motion.button
              whileHover={{
                scale: 1.02,
                borderColor: "rgba(255,255,255,0.6)",
                backgroundColor: "rgba(255,255,255,0.03)",
              }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-4 border border-white/20 text-white font-medium text-sm tracking-widest rounded-none transition-colors duration-300 backdrop-blur-sm w-full sm:w-auto"
            >
              VIEW LOOKBOOK
            </motion.button>
          </motion.div>

          {/* Trust / Highlights */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-3 gap-y-4 gap-x-12 mt-20 pt-8 border-t border-white/10 max-w-2xl text-xs tracking-wider text-gray-400 uppercase"
          >
            <div className="flex items-center gap-3">
              <span className="font-serif text-emerald-400 text-lg">01 /</span>
              <span>Complimentary Shipping</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-serif text-emerald-400 text-lg">02 /</span>
              <span>30-Day Bespoke Return</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-serif text-emerald-400 text-lg">03 /</span>
              <span>Secured Encryption</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Offer Tag */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 right-8 hidden md:block z-20"
      >
        <div className="bg-[#0B0F12]/60 backdrop-blur-xl px-5 py-3 border border-white/10 text-xs tracking-widest uppercase text-gray-300 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          Exclusive Access:{" "}
          <span className="text-white font-bold">Use CODE: LUXE26</span>
        </div>
      </motion.div>

      {/* Minimal Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-8 hidden md:flex items-center gap-3 text-white text-xs tracking-widest z-20"
      >
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-emerald-400"
          />
        </div>
        <span className="uppercase text-gray-400">Scroll</span>
      </motion.div>
    </div>
  );
};

export default Hero;
