import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";

const tracks = [
  { n: "01", title: "Clinical validation partners", body: "Study sites, clinicians, labs, and research collaborators." },
  { n: "02", title: "Technical & regulatory mentors", body: "AI/ML, medical imaging, diagnostics, FDA, and biostatistics." },
  { n: "03", title: "Institutional pilots", body: "Sports medicine, universities, health systems, and community health." },
];

export default function PartnerBand() {
  return (
    <section className="relative overflow-hidden border-t border-white/10 bg-[#040A12] py-16 sm:py-20">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/12 bg-[linear-gradient(135deg,#0B2A3F_0%,#061521_55%,#0A1F2E_100%)] p-8 sm:p-12">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-brand-cyan/18 blur-[100px]" />
              <div className="absolute inset-0 bg-grid opacity-25" />
            </div>

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              <div>
                <Eyebrow>Partner with Iron Strong</Eyebrow>
                <h2 className="mt-5 font-heading text-[clamp(1.8rem,3.2vw,2.7rem)] font-medium leading-[1.03] tracking-[-0.04em] text-white">
                  Help move a promising platform into rigorous clinical evidence.
                </h2>
                <p className="mt-5 max-w-md text-[14.5px] leading-[1.7] text-white/55">
                  We are actively looking for clinical sites, researchers, laboratory partners, health systems,
                  digital-health collaborators, and mission-aligned supporters.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/partner" className="btn-primary group">
                    Start a conversation
                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                  <a href="mailto:contactus@ironstronginitiative.com" className="btn-ghost">
                    <Mail size={15} className="text-white/60" />
                    Email us
                  </a>
                </div>
              </div>

              <ul className="space-y-5">
                {tracks.map((track) => (
                  <li key={track.n} className="flex gap-4 border-b border-white/10 pb-5 last:border-0 last:pb-0">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-brand-cyan/70">{track.n}</span>
                    <div>
                      <p className="text-[14px] font-medium text-white">{track.title}</p>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-white/45">{track.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}