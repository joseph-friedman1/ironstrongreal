import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.svg";

const links = [
  { label: "Technology", to: "/technology" },
  { label: "Clinical Validation", to: "/clinical-validation" },
  { label: "Impact", to: "/impact" },
  { label: "Team", to: "/team" },
  { label: "About", to: "/about" },
  { label: "Partner With Us", to: "/partner" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-white/10 bg-brand-navy/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[74px] w-full max-w-[1240px] items-center justify-between px-5 sm:px-6">
        <Link to="/" className="group flex items-center gap-3" aria-label="Iron Strong Health Initiative home">
          <img
            src={logo}
            alt="Iron Strong Health Initiative"
            className="h-9 w-9 object-contain transition-transform duration-500 group-hover:scale-105 sm:h-10 sm:w-10"
          />
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[12px] font-semibold tracking-[0.22em] text-white">IRON STRONG</span>
            <span className="mt-[5px] text-[8px] tracking-[0.32em] text-white/45">HEALTH INITIATIVE</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const active = pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={cn(
                  "relative py-2 text-[12.5px] font-medium tracking-tight text-white/60 transition-colors duration-300 hover:text-white",
                  active && "text-white"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-[3px] h-px origin-left scale-x-0 bg-gradient-to-r from-brand-cyan to-transparent transition-transform duration-500",
                    active && "scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            to="/partner"
            className="hidden items-center gap-1.5 text-[12.5px] font-medium text-white/70 transition-colors hover:text-white xl:inline-flex"
          >
            Get involved
            <ArrowUpRight size={14} />
          </Link>
          <Link
            to="/donate"
            className="hidden rounded-full border border-white/18 px-5 py-2.5 text-[12.5px] font-medium text-white transition-all duration-500 hover:border-brand-cyan/60 hover:text-brand-cyan sm:inline-flex"
          >
            Donate
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-white/40 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-brand-navy/95 backdrop-blur-xl lg:hidden"
          >
            <div className="shell flex flex-col gap-1 py-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                >
                  <Link
                    to={link.to}
                    className="flex items-center justify-between border-b border-white/8 py-4 font-heading text-[22px] font-medium tracking-[-0.03em] text-white"
                  >
                    {link.label}
                    <ArrowUpRight size={18} className="text-white/35" />
                  </Link>
                </motion.div>
              ))}
              <div className="mt-5 flex gap-3">
                <Link to="/partner" className="btn-primary flex-1">
                  Partner With Us
                </Link>
                <Link to="/donate" className="btn-ghost flex-1">
                  Donate
                </Link>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}