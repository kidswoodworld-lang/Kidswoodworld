"use client";

import { motion } from "framer-motion";
import { categories } from "@/data/categories";

const accentMap = {
  sky: "bg-sky",
  sun: "bg-sun",
  coral: "bg-coral",
  leaf: "bg-leaf",
};

export default function CategoryGrid() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 max-w-xl">
        <p className="font-hand text-2xl text-wood-dark">what we build</p>
        <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
          Four ways we furnish a room, one at a time
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border-2 border-wood-light bg-white/60 p-6 shadow-sm transition-shadow hover:shadow-xl"
          >
            <span
              className={`absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-20 transition-transform duration-300 group-hover:scale-125 ${accentMap[cat.accent]}`}
              aria-hidden="true"
            />
            <h3 className="relative font-display text-xl font-700 text-ink">{cat.title}</h3>
            <p className="relative mt-2 text-sm text-ink/70">{cat.blurb}</p>
            <p className="relative mt-4 text-xs italic text-ink/40">
              Photo placeholder — swap in {cat.image} once your design zip is added.
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
