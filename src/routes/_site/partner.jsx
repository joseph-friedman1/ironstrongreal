import { createFileRoute } from "@tanstack/react-router";
import { Mail } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import PartnerForm from "@/components/site/PartnerForm";
import ResearchNotice from "@/components/site/ResearchNotice";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/_site/partner")({
  head: () => ({
    meta: [
      { title: "Partner With Us | Iron Strong Health Initiative" },
      {
        name: "description",
        content:
          "Partner with Iron Strong on clinical validation, technical and regulatory mentorship, institutional pilots, or philanthropic support.",
      },
    ],
  }),
  component: PartnerPage,
});

const tracks = [
  {
    n: "01",
    title: "Clinical validation partners",
    body: "Study sites, clinicians, laboratories, and research collaborators who can help design and run prospective validation.",
  },
  {
    n: "02",
    title: "Technical & regulatory mentors",
    body: "Expertise in AI/ML, medical imaging, diagnostics, FDA pathways, and biostatistics.",
  },
  {
    n: "03",
    title: "Institutional pilots",
    body: "Sports medicine programs, universities, health systems, and community health organizations.",
  },
];

function PartnerPage() {
  return (
    <>
      <PageHero
        eyebrow="Partner with us"
        title={
          <>
            Help move a promising platform into
            <span className="text-gradient"> rigorous clinical evidence.</span>
          </>
        }
        description="We are actively looking for clinical sites, researchers, laboratory partners, health systems, digital-health collaborators, and mission-aligned supporters. If you work on iron deficiency, anemia, or point-of-care screening, we would like to talk."
      />

      <section className="bg-[#050C16] py-16 sm:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">Where we need help</p>
              <ul className="mt-8 space-y-7">
                {tracks.map((track) => (
                  <li key={track.n} className="border-b border-white/10 pb-7 last:border-0 last:pb-0">
                    <div className="flex gap-4">
                      <span className="font-mono text-[9px] tracking-[0.2em] text-brand-cyan/70">{track.n}</span>
                      <div>
                        <p className="text-[14.5px] font-medium text-white">{track.title}</p>
                        <p className="mt-1.5 text-[12.5px] leading-relaxed text-white/45">{track.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/30">Direct contact</p>
                <a
                  href="mailto:contactus@ironstronginitiative.com"
                  className="mt-3 inline-flex items-center gap-2 text-[14px] font-medium text-white transition-colors hover:text-brand-cyan"
                >
                  <Mail size={15} className="text-brand-cyan" />
                  contactus@ironstronginitiative.com
                </a>
                <p className="mt-3 text-[11.5px] leading-relaxed text-white/35">
                  Iron Strong Health Initiative, Inc. &middot; 501(c)(3) nonprofit &middot; South Orange, New Jersey
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <PartnerForm />
          </Reveal>
        </div>
      </section>

      <ResearchNotice />
    </>
  );
}