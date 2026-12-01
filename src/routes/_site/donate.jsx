import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import SpotlightGrid from "@/components/site/SpotlightGrid";

export const Route = createFileRoute("/_site/donate")({
  head: () => ({
    meta: [
      { title: "Donate | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "Support Iron Strong's research-stage iron deficiency and anemia screening work. Iron Strong Health Initiative is a 501(c)(3) nonprofit.",
      },
    ],
  }),
  component: DonatePage,
});

const tiers = [
  {
    amount: "$25",
    title: "Community screening materials",
    body: "Print and digital education used at outreach events and with local teams.",
  },
  {
    amount: "$100",
    title: "Capture + quality tooling",
    body: "Supports the capture guidance and image quality checks the platform depends on.",
  },
  {
    amount: "$500",
    title: "Validation infrastructure",
    body: "Helps fund study preparation, data handling, and paired reference measurements.",
  },
  {
    amount: "Custom",
    title: "Institutional partnership",
    body: "For foundations, health systems, and donors interested in supporting validation directly.",
  },
];

const uses = [
  { title: "Research infrastructure", body: "Data pipelines, model development, and secure handling of blood-linked development data." },
  { title: "Clinical validation", body: "Protocol development, IRB preparation, and the logistics of prospective data collection." },
  { title: "Community outreach", body: "Screening education with student-athletes, schools, and community health partners." },
];

function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title={
          <>
            Support a nonprofit building
            <span className="text-gradient"> better early screening.</span>
          </>
        }
        description="Iron Strong Health Initiative is a 501(c)(3) nonprofit. Gifts support research infrastructure, clinical validation, and community screening education — and keep accessibility central as the technology develops."
      />

      <section className="bg-[#050C16] py-16 sm:py-20">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Ways to give" title="Every gift moves the research forward." />
            <p className="max-w-sm rounded-2xl border border-white/10 bg-white/[0.025] p-4 text-[11.5px] leading-relaxed text-white/40">
              Online giving is being set up. To make a gift today, email us and we will send secure giving instructions
              and a receipt.
            </p>
          </div>

          <SpotlightGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tiers.map((tier, i) => (
              <Reveal key={tier.amount} delay={i * 0.07}>
                <div data-spotlight className="card-surface spotlight flex h-full flex-col p-6">
                  <p className="font-heading text-[26px] font-medium tracking-[-0.03em] text-white">{tier.amount}</p>
                  <p className="mt-4 text-[13.5px] font-medium leading-snug text-white">{tier.title}</p>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/40">{tier.body}</p>
                  <a
                    href={`mailto:contactus@ironstronginitiative.com?subject=Donation%20to%20Iron%20Strong%20-%20${encodeURIComponent(tier.amount)}`}
                    className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[12px] font-medium text-brand-cyan transition-colors hover:text-white"
                  >
                    Give by email
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </Reveal>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-20 sm:py-24">
        <div className="shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">Where support goes</p>
            <h2 className="mt-5 font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
              Funding the evidence, not the marketing.
            </h2>
            <a
              href="mailto:contactus@ironstronginitiative.com?subject=Supporting%20Iron%20Strong"
              className="btn-primary group mt-8"
            >
              <Mail size={15} />
              Talk to our team
              <ArrowUpRight
                size={15}
                className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </Reveal>

          <div className="space-y-4">
            {uses.map((use, i) => (
              <Reveal key={use.title} delay={i * 0.08}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-6">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-brand-cyan/70">0{i + 1}</span>
                    <p className="text-[14.5px] font-medium text-white">{use.title}</p>
                  </div>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">{use.body}</p>
                </div>
              </Reveal>
            ))}
            <p className="pt-2 text-[10.5px] leading-relaxed text-white/30">
              Iron Strong Health Initiative, Inc. is a 501(c)(3) nonprofit organization. Contributions are
              tax-deductible to the extent allowed by law. Please consult your tax advisor.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}