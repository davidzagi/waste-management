"use client";
import { motion } from "framer-motion";

const steps = [
  "Schedule a pickup online or by phone",
  "Our team arrives for waste collection",
  "Waste is transported to our processing facility",
  "Recycling and safe disposal carried out",
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>

        <div className="space-y-10">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="flex items-start space-x-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <span className="text-2xl font-bold text-green-600">
                {index + 1}
              </span>
              <p className="text-gray-700">{step}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
