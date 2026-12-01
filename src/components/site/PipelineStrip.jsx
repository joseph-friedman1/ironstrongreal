import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const steps = [
  { label: "Image", detail: "Standardized conjunctival photo" },
  { label: "Computer vision", detail: "Region isolation + normalization" },
  { label: "Machine learning", detail: "Feature-level risk modeling" },
  { label: "Risk signal", detail: "Research-stage output" },
];

export default function PipelineStrip() {
  return (
    <section className="relative border-b border-white/10 bg-[#040A12] py-14 sm:py-16">
      <div className="shell">
        <Reveal className="mb-10 flex items-center justify-between">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-white/35">The pipeline</p>
          <p className="hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-brand-aqua/70 sm:block">
            research-stage
          </p>
        </Reveal>

        <div className="relative">
          <div className="absolute inset-x-0 top-[5px] hidden h-px bg-gradient-to-r from-white/10 via-brand-cyan/35 to-white/10 md:block" />
          <motion.span
            aria-hidden
            className="absolute top-[2px] hidden h-[7px] w-[7px] rounded-full bg-brand-aqua shadow-[0_0_14px_3px_rgba(88,232,225,.75)] md:block"
            animate={{ left: ["0%", "99%"], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "linear", times: [0, 0.08, 0.9, 1] }}
          />

          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.label} delay={i * 0.1} className="relative pl-6 md:pl-0">
                <span className="absolute left-0 top-[2px] h-[7px] w-[7px] rounded-full bg-brand-cyan md:hidden" />
                <span className="absolute -left-[2px] top-[3px] hidden h-[5px] w-[5px] rounded-full bg-white/20 md:block" />
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-[15px] font-medium tracking-tight text-white">{step.label}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-white/40">{step.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}