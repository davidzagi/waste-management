"use client";
import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending...");

    await fetch("/api/contact", {
      method: "POST",
      body: new FormData(e.target as HTMLFormElement),
    });

    setStatus("Message sent!");
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section id="contact" className="py-20 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-8 text-center">Contact Us</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            name="name"
            type="text"
            placeholder="Your name"
            className="w-full p-3 rounded bg-gray-800 outline-none"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your email"
            className="w-full p-3 rounded bg-gray-800 outline-none"
            required
          />
          <textarea
            name="message"
            placeholder="Your message"
            rows={5}
            className="w-full p-3 rounded bg-gray-800 outline-none"
          ></textarea>

          <button className="px-6 py-3 bg-green-600 rounded-lg hover:bg-green-700 transition">
            Send Message
          </button>

          {status && <p className="text-center mt-4">{status}</p>}
        </form>
      </div>
    </section>
  );
}
