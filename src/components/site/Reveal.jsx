import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1];

export function Reveal({ children, delay = 0, y = 26, className }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function MaskReveal({ children, delay = 0, className }) {
  return (
    <span className={cn("block overflow-hidden pb-[0.14em] -mb-[0.14em]", className)}>
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Eyebrow({ children, className, tone = "cyan" }) {
  return (
    <span
      className={cn(
        "eyebrow",
        tone === "flare" && "text-brand-flare",
        tone === "ink" && "text-[#0C6E93]",
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full bg-brand-cyan shadow-[0_0_12px_2px_rgba(25,185,242,.55)]",
          tone === "flare" && "bg-brand-flare shadow-[0_0_12px_2px_rgba(255,67,95,.55)]",
          tone === "ink" && "bg-[#0C6E93] shadow-none"
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, description, light = false, className }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <Eyebrow tone={light ? "ink" : "cyan"}>{eyebrow}</Eyebrow> : null}
      <h2
        className={cn(
          "mt-4 font-heading text-[clamp(2.25rem,4.7vw,4rem)] font-medium leading-[0.99] tracking-[-0.052em]",
          light ? "text-brand-ink" : "text-white"
        )}
      >
        <MaskReveal delay={0.06}>{title}</MaskReveal>
      </h2>
      {description ? (
        <p className={cn("mt-4 max-w-2xl text-[16px] leading-[1.65]", light ? "text-[#4A5F73]" : "text-white/55")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}