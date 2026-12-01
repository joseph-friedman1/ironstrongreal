import { createFileRoute } from "@tanstack/react-router";
import PageHero from "@/components/site/PageHero";
import TechnologyPipeline from "@/components/site/TechnologyPipeline";
import ComparisonTable from "@/components/site/ComparisonTable";
import ResearchNotice from "@/components/site/ResearchNotice";
import PartnerBand from "@/components/site/PartnerBand";
import { Reveal, SectionHeading } from "@/components/site/Reveal";
import SpotlightGrid from "@/components/site/SpotlightGrid";

export const Route = createFileRoute("/_site/technology")({
  head: () => ({
    meta: [
      { title: "Technology | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "How Iron Strong turns a standardized smartphone image of the lower-eyelid conjunctiva into a research-stage risk signal using computer vision and machine learning.",
      },
    ],
  }),
  component: TechnologyPage,
});

const signals = ["Color", "Vascularity", "Brightness", "Texture", "Spatial patterns"];

function TechnologyPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        title={
          <>
            From one image to a clinically meaningful
            <span className="text-gradient"> research signal.</span>
          </>
        }
        description="Our research pipeline combines standardized conjunctival imaging, computer vision, and machine learning with blood-test-linked development data. Four stages, one continuous workflow."
      />

      <TechnologyPipeline />

      <section className="border-t border-white/10 bg-[#050C16] py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Why it is different"
            title="Built for the first screen, not the lab bench."
            description="Iron Strong is designed around the tool people already carry. No specialized imaging hardware, and no initial blood draw to generate a research-stage risk signal."
          />
          <div className="mt-8">
            <ComparisonTable />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/10 bg-[#040A12] py-16 sm:py-20">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/3 top-0 h-[320px] w-[520px] rounded-full bg-brand-cyan/8 blur-[130px]" />
        </div>
        <div className="shell relative grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <h2 className="font-heading text-[clamp(2.1rem,4vw,3.5rem)] font-medium leading-[1.0] tracking-[-0.05em] text-white">
              Not just &ldquo;does the eyelid look pale?&rdquo;
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-[15px] leading-[1.75] text-white/55">
              The platform is designed to evaluate combinations of color, vascularity, brightness, texture, and spatial
              features that may correlate with laboratory-confirmed hematologic and iron-status measurements. Each
              capture is standardized, normalized, and quality-checked before it reaches a model.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {signals.map((signal) => (
                <span
                  key={signal}
                  className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/60"
                >
                  {signal}
                </span>
              ))}
            </div>
            <SpotlightGrid className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Standardized capture", body: "Guided framing, lighting, and focus checks at the point of capture." },
                { title: "Quality gating", body: "Unusable images are rejected before they can influence a result." },
                { title: "Blood-linked data", body: "~6,000 development images paired with reference lab measurements." },
                { title: "Deployment-minded", body: "Designed for rapid point-of-need use in clinics, schools, and field settings." },
              ].map((item) => (
                <div
                  key={item.title}
                  data-spotlight
                  className="spotlight rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors duration-500 hover:border-brand-cyan/25"
                >
                  <p className="text-[13px] font-medium text-white">{item.title}</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-white/40">{item.body}</p>
                </div>
              ))}
            </SpotlightGrid>
          </Reveal>
        </div>
      </section>

      <ResearchNotice />
      <PartnerBand />
    </>
  );
}