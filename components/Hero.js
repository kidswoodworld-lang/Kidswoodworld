"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import WhatsAppButton from "./WhatsAppButton";
import Link from "next/link";

const blocks = [
  { letter: "K", color: "bg-sky" },
  { letter: "I", color: "bg-coral" },
  { letter: "D", color: "bg-sun" },
  { letter: "S", color: "bg-leaf" },
];

export default function Hero() {
  // Subtle mouse-parallax on the signature halo — moves a few pixels
  // opposite the cursor so it feels like it's floating in front of
  // the page rather than pinned flat to it. Small range on purpose.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-1, 1], [6, -6]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-1, 1], [-6, 6]), { stiffness: 80, damping: 20 });

  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
  }

  return (
    <section className="relative overflow-hidden px-5 pb-24 pt-14 sm:pt-20">
      <div className="pointer-events-none absolute inset-0 paper-grain opacity-40" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block rounded-full border-2 border-wood bg-white/60 px-4 py-1 font-hand text-lg text-wood-dark">
            handmade in Sharjah, UAE
          </span>
          <h1 className="mt-5 font-display text-4xl font-800 leading-[1.05] text-ink sm:text-5xl lg:text-6xl">
            Furniture built around
            <span className="relative mx-2 inline-block text-coral">
              your child
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 9C40 2 160 2 198 9"
                  stroke="#F6B93B"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: 0.5, ease: "easeInOut" }}
                />
              </svg>
            </span>
            , not a warehouse shelf.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink/70">
            Kids Wood World is the UAE's dedicated children's furniture
            workshop — every bunk bed, wardrobe and study unit is custom
            built to fit your child's room, in materials made to last.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <WhatsAppButton text="Start your project" />
            <Link
              href="/projects"
              className="focus-ring font-display font-700 text-ink underline decoration-sky decoration-4 underline-offset-4 hover:text-sky"
            >
              See delivered projects →
            </Link>
          </div>
        </motion.div>

        {/* Signature element: a halo ring orbiting toy blocks that spell
            KIDS, echoing the logo's halo. Reacts a few degrees to the
            cursor for depth, floats gently on its own otherwise. */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
          style={{ perspective: 800 }}
        >
          <motion.div
            style={{ rotateX: rx, rotateY: ry }}
            className="relative flex h-full w-full items-center justify-center"
          >
            <motion.svg
              viewBox="0 0 200 200"
              className="absolute inset-0 h-full w-full text-sky"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
            >
              <ellipse
                cx="100"
                cy="100"
                rx="92"
                ry="30"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeDasharray="4 14"
                strokeLinecap="round"
              />
            </motion.svg>

            <motion.svg
              viewBox="0 0 200 200"
              className="absolute inset-0 h-full w-full text-coral/40"
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
            >
              <ellipse
                cx="100"
                cy="100"
                rx="70"
                ry="70"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="2 10"
              />
            </motion.svg>

            <div className="relative z-10 flex gap-2 sm:gap-3">
              {blocks.map((b, i) => (
                <motion.div
                  key={b.letter}
                  className={`flex h-14 w-14 items-center justify-center rounded-xl ${b.color} font-display text-2xl font-800 text-white shadow-[0_5px_0_0_rgba(43,33,64,0.35)] sm:h-20 sm:w-20 sm:text-4xl`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1, y: [0, -14, 0] }}
                  transition={{
                    opacity: { duration: 0.4, delay: 0.3 + i * 0.08 },
                    scale: { duration: 0.4, delay: 0.3 + i * 0.08 },
                    y: {
                      repeat: Infinity,
                      duration: 3,
                      delay: 1 + i * 0.25,
                      ease: "easeInOut",
                    },
                  }}
                >
                  {b.letter}
                </motion.div>
              ))}
            </div>

            <motion.div
              aria-hidden="true"
              className="absolute -right-2 top-4 h-8 w-8 rounded-full bg-sun sm:h-10 sm:w-10"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 2.4, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute -left-3 bottom-6 h-6 w-6 rounded-full bg-coral sm:h-8 sm:w-8"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut", delay: 0.4 }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute left-6 -top-4 h-5 w-5 rounded-full bg-leaf sm:h-6 sm:w-6"
              animate={{ y: [0, -6, 0], x: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 3.4, ease: "easeInOut", delay: 0.8 }}
            />
          </motion.div>
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="relative mx-auto mt-16 flex w-fit flex-col items-center gap-1 text-ink/40"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
      >
        <span className="font-hand text-base">scroll</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>
    </section>
  );
}
