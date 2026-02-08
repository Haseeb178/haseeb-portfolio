"use client";

import FadeIn from "./FadeIn";
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    alert("Message sent (demo). Backend connect karna hoga.");
  };

  return (
    <FadeIn>
      <section id="contact" className="py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-12 text-blue-400">
          Contact
        </h2>

        <div className="section-box grid md:grid-cols-2 gap-12">

          {/* LEFT SIDE */}
          <div className="space-y-4">
            <h3 className="text-4xl font-bold text-blue-400">
              Haseeb Ahmed
            </h3>

            <p className="text-gray-400">
              haseeb.ahmed2k1@gmail.com
            </p>

            <p className="text-gray-400">
              0306-5757492
            </p>

            <a
              href="https://www.linkedin.com/in/haseeb-ahmed-a9229a203/"
              target="_blank"
              className="flex items-center gap-3 text-blue-400 hover:text-blue-300 transition"
            >
              {/* LinkedIn SVG */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6 1.1 6 0 4.88 0 3.5 0 2.12 1.1 1 2.48 1 3.86 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.53-1 1.83-2.2 3.77-2.2C20.4 8 24 10.4 24 15.2V24h-4v-7.7c0-1.83-.03-4.2-2.6-4.2-2.6 0-3 2-3 4V24h-4V8z"/>
              </svg>

              LinkedIn Profile
            </a>
          </div>

          {/* RIGHT SIDE FORM */}
          {/* <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 p-3 rounded focus:outline-none focus:border-blue-500"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={handleChange}
              className="w-full bg-gray-900 border border-gray-700 p-3 rounded focus:outline-none focus:border-blue-500"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              rows={5}
              className="w-full bg-gray-900 border border-gray-700 p-3 rounded focus:outline-none focus:border-blue-500"
              required
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 rounded-lg shadow hover:scale-105 transition"
            >
              Send Message
            </button>
          </form> */}
        </div>
      </section>
    </FadeIn>
  );
}
