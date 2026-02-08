"use client";

import { motion } from "framer-motion";
import FadeIn from "./FadeIn";
import Link from "next/link";

function Card({ img, title, link }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -6 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="bg-gray-900/70 border border-gray-800 rounded-xl overflow-hidden shadow-xl"
    >
      <img src={img} className="w-full h-40 object-cover" />

      <div className="p-4 text-center">
        <h3 className="text-blue-400 font-semibold mb-2">{title}</h3>

        <a
          href={link}
          target="_blank"
          className="inline-block bg-blue-600 px-4 py-2 rounded text-sm hover:bg-blue-500 transition"
        >
          View Project
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <FadeIn>
      <section id="projects" className="py-20 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10 text-blue-400">
          My Projects
        </h2>

        <div className="section-box">
          <div className="grid md:grid-cols-4 gap-6">
            <Card img="/p1.png" title="POSales System" link="https://github.com/Haseeb178/POSales" />
            <Card img="/p2.png" title="Tech-Shop" link="https://github.com/Haseeb178/techshop-project" />
            <Card img="/p3.png" title="Netflix-Clone" link="https://github.com/Haseeb178/netflix-clone" />
            <Card img="/p4.png" title="Brand Promoting" link="https://github.com/Haseeb178/Brand-Promoting-Web" />
          </div>

          {/* SEE MORE */}
          <div className="text-center mt-10">
            <Link
              href="/projects"
              className="inline-block border border-blue-500 text-blue-400 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition"
            >
              See More Projects →
            </Link>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
