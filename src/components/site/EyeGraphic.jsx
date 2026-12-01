import { useId } from "react";

export default function EyeGraphic({ className = "", wire = false }) {
  const uid = useId().replace(/[:]/g, "");
  const id = (name) => `${name}-${uid}`;

  return (
    <svg
      viewBox="0 0 320 200"
      className={className}
      role="img"
      aria-label="Macro illustration of the lower-eyelid conjunctiva"
    >
      <defs>
        <linearGradient id={id("skin")} x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#e2b9ab" />
          <stop offset="45%" stopColor="#cf9a8e" />
          <stop offset="100%" stopColor="#9c5b58" />
        </linearGradient>
        <radialGradient id={id("sclera")} cx="50%" cy="45%" r="62%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#eef4f7" />
          <stop offset="100%" stopColor="#c9d7df" />
        </radialGradient>
        <radialGradient id={id("iris")} cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#061119" />
          <stop offset="34%" stopColor="#2f6d84" />
          <stop offset="64%" stopColor="#1d5165" />
          <stop offset="100%" stopColor="#08222d" />
        </radialGradient>
        <linearGradient id={id("conj")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#d98284" />
          <stop offset="35%" stopColor="#f2a6a4" />
          <stop offset="70%" stopColor="#d9757c" />
          <stop offset="100%" stopColor="#b8565f" />
        </linearGradient>
        <radialGradient id={id("vig")} cx="50%" cy="50%" r="74%">
          <stop offset="52%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#0a1a24" stopOpacity="0.6" />
        </radialGradient>
      </defs>

      <rect width="320" height="200" fill={`url(#${id("skin")})`} />
      <path d="M14 100 C72 44 248 44 306 100 C248 156 72 156 14 100 Z" fill={`url(#${id("sclera")})`} />
      <path d="M14 100 C72 44 248 44 306 100 C248 76 72 76 14 100 Z" fill="#0b2430" opacity="0.26" />

      <circle cx="160" cy="99" r="37" fill={`url(#${id("iris")})`} />
      <circle cx="160" cy="99" r="37" fill="none" stroke="#0b2b38" strokeWidth="1.2" opacity="0.8" />
      <circle cx="160" cy="99" r="15" fill="#040d12" />
      <circle cx="149" cy="88" r="6.5" fill="#ffffff" opacity="0.72" />
      <circle cx="172" cy="111" r="3" fill="#9fe9ff" opacity="0.45" />

      <path
        d="M40 128 C110 176 210 176 280 128"
        fill="none"
        stroke={`url(#${id("conj")})`}
        strokeWidth="17"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M46 126 C112 168 208 168 274 126"
        fill="none"
        stroke="#ffd6d2"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.45"
      />

      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line
          key={i}
          x1={72 + i * 36}
          y1={68 - i * 1.4}
          x2={64 + i * 38}
          y2={44}
          stroke="#2a1518"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.5"
        />
      ))}

      <rect width="320" height="200" fill={`url(#${id("vig")})`} />

      {wire ? (
        <g stroke="#58e8e1" strokeWidth="0.7" opacity="0.45">
          {[40, 80, 120, 160, 200, 240, 280].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="200" />
          ))}
          {[40, 80, 120, 160].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="320" y2={y} />
          ))}
          <rect x="74" y="116" width="172" height="54" fill="none" strokeDasharray="4 4" />
        </g>
      ) : null}
    </svg>
  );
}