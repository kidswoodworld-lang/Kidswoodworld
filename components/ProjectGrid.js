"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { categories } from "@/data/categories";

const categoryTitle = Object.fromEntries(categories.map((c) => [c.slug, c.title]));

// showFilters: category tabs (projects page). Photos open in a full-size viewer.
export default function ProjectGrid({ projects, showFilters = false, initialCategory = "all" }) {
  const [active, setActive] = useState(initialCategory);
  const [openIndex, setOpenIndex] = useState(null);

  const visible = active === "all" ? projects : projects.filter((p) => p.category === active);

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback(
    (d) => setOpenIndex((i) => (i === null ? null : (i + d + visible.length) % visible.length)),
    [visible.length]
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, close, step]);

  const current = openIndex === null ? null : visible[openIndex];

  return (
    <div>
      {showFilters && (
        <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
          {[{ slug: "all", title: "All" }, ...categories].map((c) => (
            <button
              key={c.slug}
              role="tab"
              aria-selected={active === c.slug}
              onClick={() => setActive(c.slug)}
              className={`focus-ring rounded-full border-2 px-4 py-1.5 font-display text-sm font-700 transition-colors ${
                active === c.slug
                  ? "border-ink bg-ink text-paper"
                  : "border-wood-light bg-white/60 text-ink hover:border-wood"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
            className="overflow-hidden rounded-2xl border-2 border-wood-light bg-white/60 shadow-sm transition-shadow hover:shadow-xl"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="focus-ring group block w-full text-left"
              aria-label={`View ${p.title} full size`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-wood-light/40">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <p className="font-hand text-base text-wood-dark">{categoryTitle[p.category]}</p>
                <h3 className="mt-1 font-display text-lg font-700 text-ink">{p.title}</h3>
              </div>
            </button>
          </motion.article>
        ))}
      </div>

      {current && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={close}
        >
          <button
            onClick={(e) => { e.stopPropagation(); step(-1); }}
            className="focus-ring absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-paper/90 px-4 py-2 text-2xl text-ink"
            aria-label="Previous photo"
          >
            ‹
          </button>
          <figure className="max-h-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.image}
              alt={current.title}
              className="max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <figcaption className="mt-3 text-center font-display text-paper">
              {current.title}
            </figcaption>
          </figure>
          <button
            onClick={(e) => { e.stopPropagation(); step(1); }}
            className="focus-ring absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-paper/90 px-4 py-2 text-2xl text-ink"
            aria-label="Next photo"
          >
            ›
          </button>
          <button
            onClick={close}
            className="focus-ring absolute right-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xl text-ink"
            aria-label="Close"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
