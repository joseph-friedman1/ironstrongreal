import { Activity, BrainCircuit, Check, Cpu, ScanEye } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import SpotlightGrid from "./SpotlightGrid";

const steps = [
  {
    icon: ScanEye,
    title: "Capture",
    body: "A standardized smartphone image of the lower-eyelid conjunctiva.",
  },
  {
    icon: Cpu,
    title: "Process",
    body: "Computer vision isolates, normalizes, and quality-checks the relevant region.",
  },
  {
    icon: BrainCircuit,
    title: "Analyze",
    body: "Machine-learning models evaluate color, vascularity, brightness, texture, and spatial patterns.",
  },
  {
    icon: Activity,
    title: "Screen",
    body: "A research-stage risk signal indicates when confirmatory blood testing may be appropriate.",
  },
];

const differentiators = [
  "Smartphone-based image capture",
  "No specialized imaging hardware",
  "No initial blood draw for screening",
  "~6,000 blood-test-linked development images",
  "Computer vision + machine learning",
  "Designed for rapid point-of-need deployment",
];

export default function StepsGrid() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#050C16] py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-brand-cyan/8 blur-[130px]" />
      </div>

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The technology"
            title={
              <>
                From one image to a clinically meaningful
                <span className="text-gradient"> research signal.</span>
              </>
            }
            description="Our research pipeline combines standardized conjunctival imaging, computer vision, and machine learning with blood-test-linked development data."
          />
        </div>

        <SpotlightGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <div data-spotlight className="card-surface spotlight group h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl border border-brand-cyan/25 bg-brand-cyan/10 text-brand-cyan transition-colors duration-500 group-hover:bg-brand-cyan/20">
                    <step.icon size={18} />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-white/20">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-[19px] font-medium tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.65] text-white/45">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </SpotlightGrid>

        <Reveal delay={0.1}>
          <div className="mt-6 grid gap-x-10 gap-y-4 rounded-[26px] border border-white/10 bg-white/[0.02] p-7 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item) => (
              <div key={item} className="flex items-start gap-2.5">
                <Check size={14} className="mt-[2px] shrink-0 text-brand-cyan" />
                <span className="text-[13px] leading-snug text-white/65">{item}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-brand-flare/80">
            <span className="h-1 w-1 rounded-full bg-brand-flare" />
            Research-stage technology · clinical performance not yet established
          </p>
        </Reveal>
      </div>
    </section>
  );
}