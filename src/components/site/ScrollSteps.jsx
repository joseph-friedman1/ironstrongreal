import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE, SectionHeading } from "./Reveal";

/**
 * Pinned narrative: the heading holds on the left while the steps scroll past
 * on the right, the centered step lighting up as you go.
 */
export default function ScrollSteps({ eyebrow, title, description, items, className }) {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start center", "end center"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const index = Math.min(items.length - 1, Math.max(0, Math.floor(value * items.length)));
    setActive(index);
  });

  return (
    <div ref={ref} className={cn("grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16", className)}>
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-9 hidden items-center gap-2 lg:flex">
          {items.map((item, i) => (
            <span key={item.title} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.span
                className="block h-full origin-left rounded-full bg-gradient-to-r from-brand-cyan to-brand-aqua"
                animate={{ scaleX: i <= active ? 1 : 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            </span>
          ))}
        </div>
        <p className="mt-4 hidden font-mono text-[9px] uppercase tracking-[0.2em] text-white/30 lg:block">
          0{active + 1} / 0{items.length} &middot; {items[active]?.title}
        </p>
      </div>

      <div className="space-y-4">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.85, ease: EASE }}
          >
            <div
              className={cn(
                "rounded-[26px] border p-7 transition-all duration-700 sm:p-8",
                active === i
                  ? "border-brand-cyan/40 bg-white/[0.06] shadow-[0_40px_90px_-70px_rgba(25,185,242,.9)]"
                  : "border-white/10 bg-white/[0.02]"
              )}
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-full border font-mono text-[10px] transition-colors duration-700",
                    active === i
                      ? "border-brand-cyan/50 bg-brand-cyan/15 text-brand-cyan"
                      : "border-white/12 text-white/35"
                  )}
                >
                  0{i + 1}
                </span>
                <h3 className="font-heading text-[18px] font-medium tracking-[-0.02em] text-white">{item.title}</h3>
              </div>
              <p className="mt-3.5 text-[13.5px] leading-[1.7] text-white/50">{item.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}