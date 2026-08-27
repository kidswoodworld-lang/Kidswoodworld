"use client";

import { motion, useScroll, useTransform } from "framer-motion";

// Quiet ambient atmosphere behind the whole site — soft wood-toned
// blobs that drift very slowly with scroll. Kept subtle (low opacity,
// slow movement) so it reads as texture, not decoration competing with
// content. Respects prefers-reduced-motion via the global CSS rule.
export default function ParallaxBlobs() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 3000], [0, 400]);
  const y2 = useTransform(scrollY, [0, 3000], [0, -300]);
  const y3 = useTransform(scrollY, [0, 3000], [0, 220]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <motion.div
        style={{ y: y1 }}
        className="absolute -left-24 top-24 h-72 w-72 rounded-blob bg-sky/10 blur-2xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute right-0 top-[40vh] h-96 w-96 rounded-blob bg-sun/10 blur-2xl"
      />
      <motion.div
        style={{ y: y3 }}
        className="absolute left-1/3 top-[90vh] h-80 w-80 rounded-blob bg-coral/10 blur-2xl"
      />
      <motion.div
        style={{ y: y1 }}
        className="absolute right-10 top-[150vh] h-64 w-64 rounded-blob bg-leaf/10 blur-2xl"
      />
    </div>
  );
}
