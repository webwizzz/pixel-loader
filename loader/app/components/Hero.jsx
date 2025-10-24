"use client";

import { motion } from 'framer-motion';

const Hero = () => {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: 'easeOut' } },
  };

  const arrowVariants = {
    bounce: { y: [0, 8, 0], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center">
      <img
        src="/hero-bg.jpg"
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="relative z-10">
        <motion.h1
          className="text-5xl md:text-7xl font-extrabold tracking-wide"
          initial="hidden"
          animate="visible"
          variants={textVariants}
        >
          Marius Remy
        </motion.h1>
        <motion.p
          className="text-xl md:text-2xl mt-4 text-gray-300"
          initial="hidden"
          animate="visible"
          variants={textVariants}
          transition={{ delay: 0.3 }}
        >
          Creative Developer
        </motion.p>
        <motion.div
          className="mt-8"
          variants={arrowVariants}
          animate="bounce"
        >
          <svg
            className="w-6 h-6 mx-auto text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;