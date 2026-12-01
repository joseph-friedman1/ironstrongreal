import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Eyebrow, MaskReveal } from "./Reveal";

export default function PageHero({ eyebrow, title, description, children, className }) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-white/10 pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36",
        className
      )}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(110%_90%_at_20%_-10%,#0d2c42_0%,#050c16_55%,#040a12_100%)]" />
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-50" />
        <div className="absolute -right-20 top-0 h-[320px] w-[320px] rounded-full bg-brand-cyan/10 blur-[120px]" />
      </div>

      <div className="shell relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-heading text-[clamp(2.5rem,5.4vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.055em] text-white">
            <MaskReveal delay={0.1}>{title}</MaskReveal>
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-[16px] leading-[1.65] text-white/55">{description}</p>
          ) : null}
          {children}
        </motion.div>
      </div>
    </section>
  );
}