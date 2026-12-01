import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Linkedin, Mail, Smartphone } from "lucide-react";
import logo from "@/assets/logo.svg";

const explore = [
  { label: "Technology", to: "/technology" },
  { label: "Clinical Validation", to: "/clinical-validation" },
  { label: "Impact", to: "/impact" },
  { label: "Team", to: "/team" },
  { label: "About", to: "/about" },
  { label: "The App", to: "/app" },
];

const status = [
  "Working beta",
  "Prospective validation planned",
  "FDA strategy under development",
  "Research-stage technology",
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#040A12]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand-cyan/10 blur-[140px]" />
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
      </div>

      <div className="shell relative">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-16 md:flex-row md:items-end md:py-20">
          <div>
            <p className="eyebrow">Partner with us</p>
            <h2 className="mt-5 max-w-xl font-heading text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.02] tracking-[-0.04em] text-white">
              Ready to help validate a new kind of health sensor?
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/partner" className="btn-primary group">
              Start a conversation
              <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/technology" className="btn-ghost">
              Explore the technology
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="Iron Strong Health Initiative" className="h-10 w-10 object-contain" />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[12px] font-semibold tracking-[0.22em] text-white">IRON STRONG</span>
                <span className="mt-[5px] text-[8px] tracking-[0.32em] text-white/40">HEALTH INITIATIVE</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-[13.5px] leading-[1.7] text-white/45">
              Building toward more accessible iron-deficiency and anemia screening with computer vision and machine
              learning.
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
              501(c)(3) nonprofit · South Orange, NJ
            </p>
          </div>

          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-white/35">Explore</p>
            <ul className="mt-5 space-y-3">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-[13.5px] text-white/60 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-white/35">Connect</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="mailto:contactus@ironstronginitiative.com"
                  className="inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  <Mail size={14} className="text-white/35" /> Email us
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/iron-health-initiative"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  <Linkedin size={14} className="text-white/35" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://play.google.com/store/apps/details?id=com.ironstronginitiative.ishi"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-[13.5px] text-white/60 transition-colors hover:text-white"
                >
                  <Smartphone size={14} className="text-white/35" /> Google Play
                </a>
              </li>
              <li>
                <Link to="/donate" className="text-[13.5px] text-white/60 transition-colors hover:text-white">
                  Donate
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-white/35">Research status</p>
            <ul className="mt-5 space-y-3">
              {status.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12.5px] leading-snug text-white/55">
                  <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-brand-cyan/70" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <p className="max-w-4xl text-[11px] leading-[1.75] text-white/35">
            Iron Strong&rsquo;s screening technology is research-stage and under development. It has not been cleared or
            approved by the U.S. Food and Drug Administration and is not currently intended to diagnose, treat, cure, or
            prevent disease, or to replace professional medical advice or confirmatory laboratory testing.
          </p>
          <div className="mt-6 flex flex-col gap-4 text-[11px] text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Iron Strong Health Initiative, Inc. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="transition-colors hover:text-white/70">
                Privacy Policy
              </Link>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/25">Iron sharpens iron.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}