"use client";
import { motion } from "framer-motion";

export default function Coverage() {
  return (
    <section id="coverage" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8">Coverage Areas</h2>
        <p className="mb-6 text-gray-600">
          We cover major towns and local government areas across Bauchi State.
        </p>

        <motion.img
          src="/assets/bauchimap.webp"
          alt="Bauchi coverage map"
          className="w-full max-w-xl mx-auto rounded-lg shadow"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
      </div>
    </section>
  );
}
