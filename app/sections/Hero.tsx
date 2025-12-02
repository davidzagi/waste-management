"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen flex items-center justify-center text-center bg-cover bg-center relative"
      style={{ backgroundImage: "url('/assets/hero.webp')" }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <motion.div
        className="relative z-10 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Clean Bauchi, Healthy Future
        </h1>
        <p className="text-lg text-gray-200 mb-6">
          Efficient waste management and recycling services across Bauchi State.
        </p>


       <div className="flex items-center justify-center gap-4">



        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSfLIMlE_LUnq-8vFMNhMUTDgSpN6neTzPqGbaaAt6kVb1llCw/viewform?usp=publish-editor"
          target="_blank"
          className="px-6 py-3 bg-emerald-900 text-white rounded-lg shadow hover:bg-green-700 transition"
        >
         Book a pickup
        </a>

        <a
          href="#contact"
          className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
        >
          Request Service
        </a>
        </div>
      </motion.div>
    </section>
  );
}
