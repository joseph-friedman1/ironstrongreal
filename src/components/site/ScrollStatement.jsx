import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

const statement =
  "We are exploring whether the smartphone camera can become a new type of health sensor.";
const words = statement.split(" ");
const highlighted = new Set(["smartphone", "camera", "health", "sensor."]);

function Word({ children, progress, range, isHighlighted }) {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className={cn("mr-[0.24em] inline-block", isHighlighted && "text-gradient")}
    >
      {children}
    </motion.span>
  );
}

export default function ScrollStatement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const captionOpacity = useTransform(scrollYProgress, [0.82, 0.96], [0, 1]);

  return (
    <section ref={ref} className="relative h-[240vh] bg-[#040A12]">
      <div className="sticky top-0 flex h-screen flex-col items-center justify-center overflow-hidden px-6">
        <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="h-[560px] w-[560px] rounded-full border border-white/5" />
          <div className="absolute h-[400px] w-[400px] rounded-full border border-white/5" />
          <div className="absolute h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(25,185,242,.14),transparent_68%)] blur-2xl" />
          <div className="absolute inset-0 bg-grid mask-fade-edges opacity-40" />
        </div>

        <p className="relative mb-10 font-mono text-[9.5px] uppercase tracking-[0.32em] text-brand-cyan/70">
          The premise
        </p>

        <p className="relative mx-auto max-w-5xl text-center font-heading text-[clamp(1.7rem,4.1vw,3.5rem)] font-medium leading-[1.1] tracking-[-0.042em] text-white">
          <span className="sr-only">{statement}</span>
          <span aria-hidden="true">
            {words.map((word, i) => {
              const start = (i / words.length) * 0.7;
              const end = start + 0.24;
              return (
                <Word
                  key={`${word}-${i}`}
                  progress={scrollYProgress}
                  range={[start, end]}
                  isHighlighted={highlighted.has(word)}
                >
                  {word}
                </Word>
              );
            })}
          </span>
        </p>

        <motion.p
          style={{ opacity: captionOpacity }}
          className="relative mt-12 font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/35"
        >
          That question is the reason Iron Strong exists
        </motion.p>
      </div>
    </section>
  );
}