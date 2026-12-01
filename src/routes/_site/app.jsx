import { createFileRoute } from "@tanstack/react-router";
import { Check, Play, X } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import ResearchNotice from "@/components/site/ResearchNotice";
import PartnerBand from "@/components/site/PartnerBand";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import PhoneMockup from "@/components/site/PhoneMockup";

export const Route = createFileRoute("/_site/app")({
  head: () => ({
    meta: [
      { title: "The App | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "The Iron Strong app guides a standardized conjunctival capture and returns a research-stage risk signal. Working beta for Android.",
      },
    ],
  }),
  component: AppPage,
});

const workflow = [
  { title: "Guided capture", body: "On-screen framing, lighting, and focus checks before an image is accepted." },
  { title: "On-device processing", body: "The image is normalized and quality-gated so unusable captures never produce a signal." },
  { title: "Risk signal", body: "A research-stage estimate, paired with clear guidance on confirmatory blood testing." },
];

function AppPage() {
  return (
    <>
      <PageHero
        eyebrow="The app"
        title={
          <>
            The screening workflow,
            <span className="text-gradient"> in your hand.</span>
          </>
        }
        description="The Iron Strong app guides a standardized image of the lower-eyelid conjunctiva, processes it, and returns a research-stage risk signal. It is a working beta, built for Android."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="https://play.google.com/store/apps/details?id=com.ironstronginitiative.ishi"
            target="_blank"
            rel="noreferrer"
            className="btn-primary group"
          >
            <Play size={15} className="fill-current" />
            Open on Google Play
          </a>
          <span className="rounded-full border border-white/12 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45">
            Working beta
          </span>
        </div>
      </PageHero>

      <section className="relative overflow-hidden bg-[#050C16] py-20 sm:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-brand-cyan/8 blur-[130px]" />
        </div>
        <div className="shell relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
          <div>
            <p className="eyebrow">In the app</p>
            <h2 className="mt-5 font-heading text-[clamp(1.8rem,3.2vw,2.6rem)] font-medium leading-[1.04] tracking-[-0.04em] text-white">
              Capture, process, and understand &mdash; in one flow.
            </h2>
            <div className="mt-8 space-y-6">
              {workflow.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.07}>
                  <div className="flex gap-4">
                    <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-brand-cyan/30 bg-brand-cyan/10 font-mono text-[9px] text-brand-cyan">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-[14.5px] font-medium text-white">{item.title}</p>
                      <p className="mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-white/45">{item.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(25,185,242,.18),transparent_65%)] blur-2xl"
              />
              <PhoneMockup className="w-[286px]" />
              <p className="mt-12 text-center font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/30">
                Live in-app flow · capture → analysis → risk signal
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#040A12] py-20 sm:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="What the app is"
            title="A screening workflow — not a diagnostic device."
            description="We keep the claim precise: the app estimates risk and points toward confirmatory testing. It does not diagnose anemia, and it does not replace a blood test."
          />
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[26px] border border-brand-cyan/25 bg-brand-cyan/[0.05] p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-brand-cyan">What it does</p>
                <ul className="mt-6 space-y-4">
                  {[
                    "Guides a standardized conjunctival capture",
                    "Quality-checks the image before analysis",
                    "Returns a research-stage risk signal",
                    "Suggests confirmatory blood testing when appropriate",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-snug text-white/70">
                      <Check size={15} className="mt-[2px] shrink-0 text-brand-cyan" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.025] p-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">What it does not do</p>
                <ul className="mt-6 space-y-4">
                  {[
                    "Diagnose iron deficiency or anemia",
                    "Measure ferritin directly from an image",
                    "Replace laboratory testing or clinical judgment",
                    "Provide cleared or approved medical functionality",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-[13.5px] leading-snug text-white/55">
                      <X size={15} className="mt-[2px] shrink-0 text-brand-flare/80" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <ResearchNotice text="Research-stage technology. Not FDA-cleared and not currently intended to diagnose, treat, or guide medical decisions. The app is provided for research and educational use while clinical validation is planned." />
      <PartnerBand />
    </>
  );
}