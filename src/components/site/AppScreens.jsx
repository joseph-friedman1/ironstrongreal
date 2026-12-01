import { motion } from "framer-motion";
import { Check } from "lucide-react";
import EyeGraphic from "./EyeGraphic";

const corners = [
  "left-3 top-3 border-l border-t",
  "right-3 top-3 border-r border-t",
  "left-3 bottom-3 border-b border-l",
  "right-3 bottom-3 border-b border-r",
];

function ScreenHeader({ label, status, tone = "aqua" }) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-white/40">{label}</span>
      <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-brand-aqua">
        <span
          className={`h-1 w-1 rounded-full ${tone === "flare" ? "bg-brand-flare" : "bg-brand-aqua"}`}
        />
        {status}
      </span>
    </div>
  );
}

export function CaptureScreen() {
  return (
    <div className="flex h-full flex-col bg-[#040B13] px-4 pb-6 pt-10">
      <ScreenHeader label="Capture" status="live" />
      <div className="relative mt-3 overflow-hidden rounded-[18px] border border-white/12">
        <EyeGraphic className="h-[168px] w-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040B13]/80 via-transparent to-[#040B13]/35" />
        {corners.map((c) => (
          <span key={c} className={`absolute h-4 w-4 border-brand-aqua/80 ${c}`} />
        ))}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-x-0 h-px animate-scan-y bg-brand-aqua shadow-[0_0_14px_2px_rgba(88,232,225,.7)]" />
        </div>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/55 px-2 py-[3px] font-mono text-[7px] uppercase tracking-[0.2em] text-brand-aqua">
          ROI locked
        </span>
      </div>
      <p className="mt-4 text-[12.5px] font-medium tracking-tight text-white">Align the lower eyelid</p>
      <p className="mt-1 text-[9px] leading-[1.6] text-white/45">
        Hold 10–15 cm away in even light. Keep the eye open and look slightly up.
      </p>
      <div className="mt-auto space-y-1.5 pt-4">
        {["Lighting", "Focus", "Framing"].map((item) => (
          <div key={item} className="flex items-center gap-2">
            <Check size={9} className="text-brand-aqua" />
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/55">{item}</span>
            <span className="ml-auto font-mono text-[8px] text-brand-aqua/80">ok</span>
          </div>
        ))}
        <div className="mx-auto mt-3 h-10 w-10 rounded-full border-2 border-white/60 bg-white/10" />
      </div>
    </div>
  );
}

const features = [
  { label: "Color", value: 82 },
  { label: "Vascularity", value: 67 },
  { label: "Texture", value: 54 },
  { label: "Brightness", value: 73 },
];

export function AnalyzeScreen() {
  return (
    <div className="flex h-full flex-col bg-[#040B13] px-4 pb-6 pt-10">
      <ScreenHeader label="Processing" status="cv model" />
      <div className="relative mt-3 overflow-hidden rounded-[18px] border border-brand-aqua/25">
        <EyeGraphic className="h-[150px] w-full" wire />
        <div className="absolute inset-0 bg-[#040B13]/35" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute inset-x-0 h-px animate-scan-y bg-brand-aqua/90 shadow-[0_0_14px_2px_rgba(88,232,225,.6)]" />
        </div>
        <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-[2px] font-mono text-[7px] uppercase tracking-[0.16em] text-brand-aqua">
          region 04 · conjunctiva
        </span>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <span className="text-[12px] font-medium tracking-tight text-white">Extracting features</span>
        <span className="font-mono text-[8px] text-white/40">2.1s</span>
      </div>
      <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: "4%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 2.6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-gradient-to-r from-brand-cyan to-brand-aqua"
        />
      </div>

      <div className="mt-auto space-y-2.5 pt-5">
        {features.map((f, i) => (
          <div key={f.label}>
            <div className="flex items-center justify-between font-mono text-[7.5px] uppercase tracking-[0.16em] text-white/45">
              <span>{f.label}</span>
              <span className="text-brand-aqua/80">{f.value}</span>
            </div>
            <div className="mt-1 h-[2px] w-full rounded-full bg-white/8">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${f.value}%` }}
                transition={{ duration: 1.6, delay: 0.3 + i * 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-brand-aqua/80"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ResultScreen() {
  return (
    <div className="flex h-full flex-col bg-[#040B13] px-4 pb-6 pt-10">
      <ScreenHeader label="Risk signal" status="research" tone="flare" />

      <div className="relative mt-6 flex justify-center">
        <svg viewBox="0 0 180 100" className="w-[190px]">
          <defs>
            <linearGradient id="gauge" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#58E8E1" />
              <stop offset="55%" stopColor="#19B9F2" />
              <stop offset="100%" stopColor="#FF435F" />
            </linearGradient>
          </defs>
          <path d="M16 88 A74 74 0 0 1 164 88" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="9" strokeLinecap="round" />
          <motion.path
            d="M16 88 A74 74 0 0 1 164 88"
            fill="none"
            stroke="url(#gauge)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="232"
            initial={{ strokeDashoffset: 232 }}
            animate={{ strokeDashoffset: 74 }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.circle
            cx="138"
            cy="43"
            r="5"
            fill="#FF435F"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          />
        </svg>
      </div>

      <div className="-mt-2 text-center">
        <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-white/40">Estimated risk</p>
        <p className="mt-1 font-heading text-[26px] font-medium tracking-[-0.03em] text-white">Elevated</p>
        <span className="mt-1 inline-flex items-center gap-1 rounded-full border border-brand-flare/40 bg-brand-flare/10 px-2 py-[3px] font-mono text-[7px] uppercase tracking-[0.16em] text-brand-flare">
          research-stage output
        </span>
      </div>

      <div className="mt-auto rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <p className="text-[9.5px] font-medium leading-snug text-white">Confirmatory blood testing advised</p>
        <p className="mt-1 text-[8px] leading-[1.6] text-white/45">
          Not a diagnosis. This signal does not replace laboratory testing or clinical judgment.
        </p>
      </div>
    </div>
  );
}