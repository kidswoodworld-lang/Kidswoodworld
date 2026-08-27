"use client";

import { motion } from "framer-motion";
import { materials } from "@/data/materials";

const colorMap = {
  sky: "border-sky bg-sky/10",
  coral: "border-coral bg-coral/10",
  leaf: "border-leaf bg-leaf/10",
};

export default function MaterialsShowcase() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 max-w-xl">
        <p className="font-hand text-2xl text-wood-dark">what it's made from</p>
        <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
          Three countries, one standard
        </h2>
        <p className="mt-3 text-ink/70">
          We don't use local off-cuts or unrated Chinese board. Every project
          is built from the same imported material stack, wherever in the
          UAE it's delivered.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-3">
        {materials.map((m, i) => (
          <motion.div
            key={m.country}
            initial={{ opacity: 0, y: 30, rotate: i % 2 === 0 ? -2 : 2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -6, rotate: i % 2 === 0 ? -1.5 : 1.5 }}
            transition={{ duration: 0.5, delay: i * 0.12 }}
            className={`rounded-2xl border-2 p-6 ${colorMap[m.color]}`}
          >
            <p className="font-hand text-3xl text-wood-dark">{m.country}</p>
            <h3 className="mt-2 font-display text-lg font-700 text-ink">{m.focus}</h3>
            <p className="mt-2 text-sm text-ink/70">{m.body}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
