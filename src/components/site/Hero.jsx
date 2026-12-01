import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import PhoneMockup from "./PhoneMockup";

const EASE = [0.16, 1, 0.3, 1];

const chips = [
  {
    text: "Conjunctival capture",
    sub: "standardized · quality-checked",
    className: "left-[-8%] top-[16%] hidden sm:block",
    delay: "0s",
  },
  {
    text: "Color · Vascularity · Texture",
    sub: "multidimensional features",
    className: "left-[-14%] bottom-[24%] hidden md:block",
    delay: "1.6s",
  },
  {
    text: "Image → Signal",
    sub: "research-stage output",
    className: "right-[-6%] bottom-[12%] hidden sm:block",
    delay: "3.2s",
  },
];

const lines = ["A smartphone image", "could change how we", "screen for"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32 sm:pt-36 lg:pb-32 lg:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(125%_95%_at_72%_-5%,#0e3149_0%,#061220_52%,#040a12_100%)]" />
        <div className="absolute inset-0 bg-grid mask-fade-edges opacity-70" />
        <div className="absolute -left-40 top-16 h-[440px] w-[440px] rounded-full bg-brand-cyan/10 blur-[150px]" />
        <div className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-aqua/10 blur-[150px]" />
      </div>

      <div className="shell relative grid items-center gap-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-8">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-cyan" />
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/65">
              Research-stage AI screening platform
            </span>
          </motion.div>

          <h1 className="mt-7 font-heading text-[clamp(2.6rem,5.6vw,4.35rem)] font-medium leading-[0.98] tracking-[-0.048em] text-white">
            {lines.map((line, i) => (
              <motion.span
                key={line}
                className="block"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.09, ease: EASE }}
              >
                {line}
              </motion.span>
            ))}
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: EASE }}
            >
              <span className="text-gradient">iron deficiency.</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
            className="mt-7 max-w-xl text-[15.5px] leading-[1.7] text-white/55"
          >
            Iron Strong is developing an AI-powered platform that analyzes standardized images of the lower-eyelid
            conjunctiva to identify risk of iron deficiency and anemia &mdash; designed to make early screening more
            accessible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link to="/technology" className="btn-primary group">
              Explore the technology
              <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1" />
            </Link>
            <Link to="/partner" className="btn-ghost group">
              Partner with us
              <ArrowUpRight size={15} className="text-white/50 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40"
          >
            {["501(c)(3) nonprofit", "Working beta", "Prospective validation next"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check size={12} className="text-brand-cyan" />
                {item}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <div className="relative">
            <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2">
              <div className="relative grid h-[400px] w-[400px] place-items-center sm:h-[520px] sm:w-[520px]">
                <div className="absolute inset-0 rounded-full border border-white/8" />
                <div className="absolute inset-[44px] rounded-full border border-white/10" />
                <div className="absolute inset-[44px] animate-spin-slower rounded-full">
                  <span className="absolute -top-[3px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-brand-aqua shadow-[0_0_14px_3px_rgba(88,232,225,.7)]" />
                </div>
                <div className="absolute inset-[92px] rounded-full border border-brand-cyan/20" />
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(25,185,242,.16),transparent_62%)] blur-2xl" />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 44 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.3, delay: 0.3, ease: EASE }}
            >
              <PhoneMockup />
            </motion.div>

            {chips.map((chip) => (
              <div
                key={chip.text}
                className={cn(
                  "glass absolute rounded-2xl px-4 py-3 shadow-lift animate-float-y",
                  chip.className
                )}
                style={{ animationDelay: chip.delay }}
              >
                <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-brand-aqua">{chip.text}</p>
                <p className="mt-1 text-[10px] text-white/45">{chip.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}