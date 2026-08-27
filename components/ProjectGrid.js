"use client";

import { motion } from "framer-motion";

export default function ProjectGrid({ projects }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <motion.article
          key={p.slug}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          whileHover={{ y: -6 }}
          transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
          className="overflow-hidden rounded-2xl border-2 border-wood-light bg-white/60 shadow-sm transition-shadow hover:shadow-xl"
        >
          <div className="flex aspect-[4/3] items-center justify-center bg-wood-light/40 text-center font-hand text-lg text-wood-dark">
            photo coming soon
          </div>
          <div className="p-5">
            <p className="font-hand text-base text-wood-dark">
              {p.location} · {p.year}
            </p>
            <h3 className="mt-1 font-display text-lg font-700 text-ink">{p.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{p.summary}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
