"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import WhatsAppButton from "./WhatsAppButton";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b-4 border-wood bg-paper/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-[padding] duration-300 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <Link href="/" className="focus-ring flex items-center gap-3 rounded-lg">
          <Image
            src="/logo.jpg"
            alt="Kids Wood World logo"
            width={56}
            height={56}
            className={`rounded-full border-2 border-wood object-cover transition-all duration-300 ${
              scrolled ? "h-10 w-10" : "h-14 w-14"
            }`}
            priority
          />
          <span className="hidden font-display text-lg font-700 leading-tight text-ink sm:block">
            Kids Wood World
            <span className="block font-hand text-sm font-500 text-wood-dark">
              by {siteConfig.parentCompany}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="focus-ring relative rounded font-display text-[15px] font-600 text-ink/80 transition-colors hover:text-coral"
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1.5 left-0 h-[3px] w-full rounded-full bg-coral"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <WhatsAppButton text="WhatsApp Us" className="px-4 py-2 text-sm" />
        </nav>

        <button
          className="focus-ring rounded-lg border-2 border-wood p-2 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t-2 border-wood-light bg-paper px-5 pb-5 md:hidden"
        >
          <nav className="flex flex-col gap-4 pt-4">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="focus-ring rounded font-display text-base font-600 text-ink"
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton text="WhatsApp Us" />
          </nav>
        </motion.div>
      )}
    </header>
  );
}
