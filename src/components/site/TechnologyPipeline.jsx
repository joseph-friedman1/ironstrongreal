import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";
import EyeGraphic from "./EyeGraphic";

const steps = [
  {
    n: "01",
    title: "Capture",
    body: "A standardized smartphone image of the lower-eyelid conjunctiva is captured with guided framing, lighting, and focus checks.",
    tag: "standardized image",
  },
  {
    n: "02",
    title: "Process",
    body: "Computer vision isolates, normalizes, and quality-checks the relevant region, rejecting unusable captures before analysis.",
    tag: "region isolation",
  },
  {
    n: "03",
    title: "Analyze",
    body: "Machine-learning models evaluate color, vascularity, brightness, texture, and spatial patterns across the image.",
    tag: "feature extraction",
  },
  {
    n: "04",
    title: "Screen",
    body: "The platform generates a research-stage risk signal indicating when confirmatory blood testing may be appropriate.",
    tag: "risk signal",
  },
];

const features = [
  { label: "Color", value: 82 },
  { label: "Vascularity", value: 67 },
  { label: "Texture", value: 54 },
  { label: "Brightness", value: 73 },
];

function CaptureVisual() {
  return (
    <div className="relative h-full w-full">
      <EyeGraphic className="h-full w-full" />
      <div className="absolute inset-0 bg-[#040B13]/15" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-x-0 h-px animate-scan-y bg-brand-aqua shadow-[0_0_16px_2px_rgba(88,232,225,.7)]" />
      </div>
      {[
        "left-4 top-4 border-l border-t",
        "right-4 top-4 border-r border-t",
        "left-4 bottom-4 border-b border-l",
        "right-4 bottom-4 border-b border-r",
      ].map((c) => (
        <span key={c} className={`absolute h-5 w-5 border-brand-aqua/80 ${c}`} />
      ))}
      <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-brand-aqua">
        ROI locked
      </span>
    </div>
  );
}

function ProcessVisual() {
  return (
    <div className="relative h-full w-full">
      <EyeGraphic className="h-full w-full" wire />
      <div className="absolute inset-0 bg-[#040B13]/40" />
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-x-[14%] bottom-[8%] h-[34%] rounded-lg border border-brand-aqua/70 bg-brand-aqua/10"
      >
        <span className="absolute -top-6 left-0 font-mono text-[8px] uppercase tracking-[0.18em] text-brand-aqua">
          conjunctiva · normalized
        </span>
      </motion.div>
      <div className="absolute left-4 top-4 space-y-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white/45">
        <p>exposure · balanced</p>
        <p>blur · rejected</p>
        <p className="text-brand-aqua">quality · 0.94</p>
      </div>
    </div>
  );
}

function AnalyzeVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-4 p-4">
      <div className="relative overflow-hidden rounded-xl border border-white/10">
        <EyeGraphic className="h-full w-full" wire />
        <div className="absolute inset-0 bg-[#040B13]/30" />
        {[
          { x: "28%", y: "58%" },
          { x: "52%", y: "70%" },
          { x: "70%", y: "62%" },
        ].map((pos, i) => (
          <span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-brand-aqua shadow-[0_0_10px_2px_rgba(88,232,225,.7)]"
            style={{ left: pos.x, top: pos.y }}
          />
        ))}
      </div>
      <div className="flex flex-col justify-center gap-3">
        {features.map((feature, i) => (
          <div key={feature.label}>
            <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-white/40">
              <span>{feature.label}</span>
              <span className="text-brand-aqua/80">{feature.value}</span>
            </div>
            <div className="mt-1 h-[3px] w-full rounded-full bg-white/8">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${feature.value}%` }}
                transition={{ duration: 1.3, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-brand-cyan to-brand-aqua"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScreenVisual() {
  return (
    <div className="flex h-full flex-col items-center justify-center p-6">
      <svg viewBox="0 0 200 110" className="w-[260px] max-w-full">
        <defs>
          <linearGradient id="techGauge" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#58E8E1" />
            <stop offset="55%" stopColor="#19B9F2" />
            <stop offset="100%" stopColor="#FF435F" />
          </linearGradient>
        </defs>
        <path d="M18 96 A82 82 0 0 1 182 96" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="9" strokeLinecap="round" />
        <motion.path
          d="M18 96 A82 82 0 0 1 182 96"
          fill="none"
          stroke="url(#techGauge)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="258"
          initial={{ strokeDashoffset: 258 }}
          animate={{ strokeDashoffset: 92 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
      <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.24em] text-white/35">Estimated risk</p>
      <p className="mt-1 font-heading text-[30px] font-medium tracking-[-0.03em] text-white">Elevated</p>
      <p className="mt-2 max-w-[240px] text-center text-[10.5px] leading-relaxed text-white/40">
        Confirmatory blood testing may be appropriate. Research-stage output &mdash; not a diagnosis.
      </p>
    </div>
  );
}

const visuals = [CaptureVisual, ProcessVisual, AnalyzeVisual, ScreenVisual];

export default function TechnologyPipeline() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const index = Math.min(steps.length - 1, Math.floor(value * steps.length));
    setActive(index);
  });

  const Visual = visuals[active];

  return (
    <section ref={ref} className="relative bg-[#040A12]">
      <div className="shell grid gap-8 py-14 sm:py-16 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)] lg:self-start">
          <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-[linear-gradient(160deg,#0A2131_0%,#050F19_60%,#040B13_100%)] p-5 shadow-lift">
            <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
              <span>iron strong · pipeline</span>
              <span className="text-brand-aqua">{steps[active].n} / 04</span>
            </div>

            <div className="relative mt-4 h-[320px] overflow-hidden rounded-[18px] border border-white/10 bg-[#040B13] sm:h-[360px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, scale: 1.015 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <Visual />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex gap-1.5">
              {steps.map((step, i) => (
                <div
                  key={step.n}
                  className={cn(
                    "h-[3px] flex-1 rounded-full transition-colors duration-500",
                    i <= active ? "bg-gradient-to-r from-brand-cyan to-brand-aqua" : "bg-white/10"
                  )}
                />
              ))}
            </div>
            <p className="mt-3 font-mono text-[8.5px] uppercase tracking-[0.22em] text-brand-aqua/80">
              {steps[active].tag}
            </p>
          </div>
        </div>

        <div>
          {steps.map((step, i) => (
            <div key={step.n} className="flex min-h-[38vh] items-center lg:min-h-[46vh]">
              <div
                className={cn(
                  "w-full border-l pl-6 transition-all duration-700 sm:pl-8",
                  i === active ? "border-brand-cyan/70" : "border-white/10"
                )}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={cn(
                      "font-mono text-[10px] tracking-[0.24em] transition-colors duration-500",
                      i === active ? "text-brand-cyan" : "text-white/25"
                    )}
                  >
                    {step.n}
                  </span>
                  <span
                    className={cn(
                      "h-px flex-1 transition-colors duration-500",
                      i === active ? "bg-brand-cyan/40" : "bg-white/8"
                    )}
                  />
                </div>
                <h2
                  className={cn(
                    "mt-4 font-heading text-[clamp(2.1rem,3.8vw,3.25rem)] font-medium leading-[1] tracking-[-0.05em] transition-colors duration-500",
                    i === active ? "text-white" : "text-white/35"
                  )}
                >
                  {step.title}
                </h2>
                <p
                  className={cn(
                    "mt-3 max-w-md text-[15px] leading-[1.65] transition-colors duration-500",
                    i === active ? "text-white/60" : "text-white/25"
                  )}
                >
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}