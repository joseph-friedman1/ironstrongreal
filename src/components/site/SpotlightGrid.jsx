import { useCallback } from "react";

/**
 * Wraps a card grid and drives the cursor-following glow on every card marked
 * with `data-spotlight`. One listener for the whole grid, no per-card state.
 */
export default function SpotlightGrid({ children, className, ...rest }) {
  const handleMove = useCallback((event) => {
    const card = event.target.closest("[data-spotlight]");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }, []);

  return (
    <div className={className} onMouseMove={handleMove} {...rest}>
      {children}
    </div>
  );
}