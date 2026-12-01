import { createFileRoute } from "@tanstack/react-router";
import { Check, X } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Roadmap from "@/components/site/Roadmap";
import ResearchNotice from "@/components/site/ResearchNotice";
import PartnerBand from "@/components/site/PartnerBand";
import { Reveal } from "@/components/site/Reveal";
import SpotlightGrid from "@/components/site/SpotlightGrid";
import ScrollSteps from "@/components/site/ScrollSteps";

export const Route = createFileRoute("/_site/clinical-validation")({
  head: () => ({
    meta: [
      { title: "Clinical Validation | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "Iron Strong's clinical development plan: working beta, ~6,000 blood-test-linked images, prospective IRB-reviewed validation, and FDA strategy under development.",
      },
    ],
  }),
  component: ClinicalValidationPage,
});

const status = [
  { label: "Current stage", value: "Working beta", note: "End-to-end image → signal pipeline" },
  { label: "Development dataset", value: "~6,000", note: "Blood-test-linked images" },
  { label: "Principal investigator", value: "Dr. Bradley Martin", note: "Clinical research lead" },
  { label: "Reference biomarkers", value: "Hemoglobin + Ferritin", note: "Laboratory-confirmed measures" },
  { label: "Next step", value: "Prospective IRB-reviewed validation", note: "Protocol in preparation" },
  { label: "Regulatory direction", value: "FDA strategy", note: "Under development" },
];

const evidence = [
  {
    title: "Reference standard",
    body: "Paired hemoglobin and ferritin measurements drawn alongside each standardized conjunctival image.",
  },
  {
    title: "Planned outputs",
    body: "Sensitivity, specificity, and ROC-AUC reported against the laboratory reference standard.",
  },
  {
    title: "Study design",
    body: "Prospective, IRB-reviewed protocol with a predefined capture and quality-control procedure.",
  },
];

const willClaim = [
  "A research-stage risk signal derived from conjunctival images",
  "Development data linked to laboratory-confirmed measurements",
  "Prospective validation as the next milestone",
];

const willNotClaim = [
  "That the platform diagnoses anemia or iron deficiency",
  "That the current model is clinically accurate",
  "That the technology measures ferritin from the eye",
];

function ClinicalValidationPage() {
  return (
    <>
      <PageHero
        eyebrow="Clinical validation"
        title={
          <>
            From technical feasibility to
            <span className="text-gradient"> clinical evidence.</span>
          </>
        }
        description="Our next major milestone is prospective, IRB-reviewed validation using standardized conjunctival images paired with reference blood measurements. Here is exactly where the program stands."
      />

      <section className="bg-[#050C16] py-16 sm:py-20">
        <SpotlightGrid className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {status.map((item, i) => (
            <Reveal key={item.label} delay={i * 0.05}>
              <div data-spotlight className="card-surface spotlight h-full p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">{item.label}</p>
                <p className="mt-4 font-heading text-[19px] font-medium leading-[1.25] tracking-[-0.02em] text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-[12px] leading-snug text-white/40">{item.note}</p>
              </div>
            </Reveal>
          ))}
        </SpotlightGrid>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-20 sm:py-24">
        <div className="shell">
          <ScrollSteps
            eyebrow="Evidence plan"
            title="How the platform will be measured."
            description="Clinical performance is established through prospective comparison against a laboratory reference standard — not through retrospective fit on development data."
            items={evidence}
          />
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#050C16] py-20 sm:py-24">
        <div className="shell">
          <div className="flex items-center justify-between">
            <p className="eyebrow">Clinical development roadmap</p>
            <p className="hidden font-mono text-[9.5px] uppercase tracking-[0.2em] text-brand-flare/80 sm:block">
              research-stage
            </p>
          </div>
          <div className="mt-10">
            <Roadmap />
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-20 sm:py-24">
        <div className="shell grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[26px] border border-brand-cyan/25 bg-brand-cyan/[0.05] p-7 sm:p-9">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-cyan">What we will claim</p>
              <ul className="mt-6 space-y-4">
                {willClaim.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-snug text-white/70">
                    <Check size={15} className="mt-[2px] shrink-0 text-brand-cyan" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.025] p-7 sm:p-9">
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">What we will not claim</p>
              <ul className="mt-6 space-y-4">
                {willNotClaim.map((item) => (
                  <li key={item} className="flex gap-3 text-[13.5px] leading-snug text-white/55">
                    <X size={15} className="mt-[2px] shrink-0 text-brand-flare/80" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <ResearchNotice />
      <PartnerBand />
    </>
  );
}