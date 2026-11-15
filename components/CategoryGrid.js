"use client";

import Image from "next/image";
import Link from "next/link";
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
          Five ways we furnish a room, one at a time
        </h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.slug}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="group relative overflow-hidden rounded-2xl border-2 border-wood-light bg-white/60 shadow-sm transition-shadow hover:shadow-xl"
          >
            <Link
              href={`/projects?category=${cat.slug}`}
              className="focus-ring block"
              aria-label={`See ${cat.title} projects`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-wood-light/40">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  className={`absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-60 ${accentMap[cat.accent]}`}
                  aria-hidden="true"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-xl font-700 text-ink">{cat.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{cat.blurb}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
