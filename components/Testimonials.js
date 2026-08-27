"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[index];

  return (
    <section className="bg-wood-light/30 py-20">
      <div className="mx-auto max-w-3xl px-5 text-center">
        <p className="font-hand text-2xl text-wood-dark">what parents say</p>
        <h2 className="mt-1 font-display text-3xl font-800 text-ink sm:text-4xl">
          Straight from the families we've built for
        </h2>

        <div className="relative mt-10 min-h-[180px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-xl"
            >
              <p className="font-display text-xl italic text-ink sm:text-2xl">
                "{t.quote}"
              </p>
              <footer className="mt-4 font-hand text-lg text-wood-dark">
                — {t.name}, {t.location}
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show testimonial ${i + 1}`}
              className={`focus-ring h-2.5 w-2.5 rounded-full transition-colors ${
                i === index ? "bg-coral" : "bg-wood/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
