"use client";
import { motion } from "framer-motion";

const services = [
  {
    title: "Waste Collection",
    description: "Timely pickup of household and commercial waste.",
  },
  {
    title: "Recycling",
    description: "Eco-friendly recycling for a cleaner environment.",
  },
  {
    title: "Safe Disposal",
    description: "Proper disposal methods for all waste types.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
              whileHover={{ scale: 1.03 }}
            >
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
