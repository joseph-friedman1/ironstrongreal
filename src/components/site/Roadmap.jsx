import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export const ROADMAP = [
  { n: "01", title: "Working Beta", desc: "Image pipeline + ML architecture", status: "done" },
  { n: "02", title: "Development Dataset", desc: "~6,000 blood-test-linked images", status: "done" },
  { n: "03", title: "Protocol + IRB", desc: "Prospective study preparation", status: "current" },
  { n: "04", title: "Prospective Validation", desc: "Paired images + reference biomarkers", status: "next" },
  { n: "05", title: "FDA Strategy", desc: "Q-Sub / pathway confirmation", status: "next" },
  { n: "06", title: "Scaled Deployment", desc: "Clinical + institutional pilots", status: "future" },
];

const dotStyles = {
  done: "border-brand-cyan bg-brand-cyan",
  current: "border-brand-flare bg-brand-flare",
  next: "border-white/35 bg-[#0B1D2E]",
  future: "border-white/15 bg-transparent",
};

function Node({ item }) {
  return (
    <div className="relative">
      <div className="relative flex h-[27px] items-center">
        <span className={cn("relative z-10 block h-[13px] w-[13px] rounded-full border-2", dotStyles[item.status])}>
          {item.status === "current" ? (
            <span className="absolute inset-0 animate-pulse-ring rounded-full border border-brand-flare" />
          ) : null}
        </span>
      </div>
      <p
        className={cn(
          "mt-4 font-heading text-[14px] font-medium tracking-[-0.01em]",
          item.status === "future" ? "text-white/45" : "text-white"
        )}
      >
        {item.title}
      </p>
      <p className="mt-1.5 text-[11.5px] leading-snug text-white/40">{item.desc}</p>
      {item.status === "current" ? (
        <span className="mt-2.5 inline-block rounded-full border border-brand-flare/40 bg-brand-flare/10 px-2 py-[3px] font-mono text-[7.5px] uppercase tracking-[0.16em] text-brand-flare">
          in progress
        </span>
      ) : null}
    </div>
  );
}

export default function Roadmap() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 78%", "end 65%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, restDelta: 0.001 });

  return (
    <div ref={ref} className="relative">
      <div className="relative hidden md:block">
        <div className="absolute inset-x-0 top-[13px] h-px bg-white/12" />
        <motion.div
          style={{ scaleX: fill }}
          className="absolute inset-x-0 top-[13px] h-px origin-left bg-gradient-to-r from-brand-cyan via-brand-aqua to-brand-flare"
        />
        <div className="grid grid-cols-6 gap-5">
          {ROADMAP.map((item) => (
            <Node key={item.n} item={item} />
          ))}
        </div>
      </div>

      <div className="relative space-y-7 md:hidden">
        <div className="absolute bottom-2 left-[6px] top-2 w-px bg-white/12" />
        <motion.div
          style={{ scaleY: fill }}
          className="absolute bottom-2 left-[6px] top-2 w-px origin-top bg-gradient-to-b from-brand-cyan via-brand-aqua to-brand-flare"
        />
        {ROADMAP.map((item) => (
          <div key={item.n} className="relative pl-7">
            <span
              className={cn(
                "absolute left-0 top-[6px] h-[13px] w-[13px] rounded-full border-2",
                dotStyles[item.status]
              )}
            />
            <p className="font-heading text-[14px] font-medium text-white">{item.title}</p>
            <p className="mt-1 text-[11.5px] leading-snug text-white/40">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}