import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import SpotlightGrid from "./SpotlightGrid";
import Roadmap from "./Roadmap";

const facts = [
  { label: "Current stage", value: "Working beta", note: "End-to-end image → signal pipeline" },
  { label: "Development dataset", value: "~6,000", note: "Blood-test-linked images" },
  { label: "Principal investigator", value: "Dr. Bradley Martin", note: "Clinical research lead" },
  { label: "Reference biomarkers", value: "Hemoglobin + Ferritin", note: "Laboratory-confirmed measures" },
  { label: "Next step", value: "Prospective IRB-reviewed validation", note: "Study protocol in preparation" },
  { label: "Regulatory direction", value: "FDA strategy", note: "Under development" },
];

export default function ValidationTeaser() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#040A12] py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-10 h-[380px] w-[380px] rounded-full bg-brand-cyan/8 blur-[130px]" />
      </div>

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Clinical validation"
            title="Evidence comes before deployment."
            description="Our validation plan is designed to test whether standardized conjunctival images can provide meaningful risk signals when paired with laboratory measures."
          />
          <Link to="/clinical-validation" className="btn-ghost group shrink-0">
            View the evidence plan
            <ArrowUpRight size={15} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <SpotlightGrid className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact, i) => (
            <Reveal key={fact.label} delay={i * 0.06}>
              <div data-spotlight className="card-surface spotlight h-full p-6">
                <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/35">{fact.label}</p>
                <p className="mt-4 font-heading text-[20px] font-medium tracking-[-0.02em] text-white">{fact.value}</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">{fact.note}</p>
              </div>
            </Reveal>
          ))}
        </SpotlightGrid>

        <Reveal delay={0.12}>
          <div className="mt-10">
            <Roadmap />
          </div>
        </Reveal>
      </div>
    </section>
  );
}