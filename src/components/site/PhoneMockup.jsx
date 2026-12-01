import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AnalyzeScreen, CaptureScreen, ResultScreen } from "./AppScreens";

const screens = [CaptureScreen, AnalyzeScreen, ResultScreen];

export default function PhoneMockup({ className = "" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((v) => (v + 1) % screens.length), 3600);
    return () => clearInterval(timer);
  }, []);

  const Screen = screens[index];

  return (
    <div className={cn("relative w-[268px] sm:w-[292px]", className)}>
      <div className="relative aspect-[9/19] rounded-[2.9rem] border border-white/15 bg-gradient-to-b from-[#1b2a37] via-[#0c1a26] to-[#040a11] p-[9px] shadow-[0_60px_130px_-40px_rgba(25,185,242,.55)]">
        <div className="relative h-full w-full overflow-hidden rounded-[2.45rem] bg-[#040B13] ring-1 ring-white/10">
          <div className="absolute left-1/2 top-[7px] z-20 h-[17px] w-[70px] -translate-x-1/2 rounded-full bg-black/85" />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 1.01 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full"
            >
              <Screen />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-8 -bottom-7 h-12 rounded-full bg-brand-cyan/25 blur-2xl" />
    </div>
  );
}