import { motion } from "motion/react";

/**
 * Abstract decorative shapes derived from the MeEventos / MeChat brand:
 * speech-bubble dots and curved arcs in the orange brand palette.
 * Used to reinforce brand presence across sections without being intrusive.
 */
export function BrandOrbs({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.span
        className="absolute -top-10 -left-10 h-64 w-64 rounded-full"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--brand) 35%, transparent), transparent 70%)" }}
        animate={{ y: [0, 18, 0], x: [0, 10, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute top-1/3 right-[-60px] h-80 w-80 rounded-full"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--brand-soft) 45%, transparent), transparent 70%)" }}
        animate={{ y: [0, -22, 0], x: [0, -12, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute bottom-[-40px] left-1/3 h-56 w-56 rounded-full"
        style={{ background: "radial-gradient(closest-side, color-mix(in oklab, var(--brand-deep) 30%, transparent), transparent 70%)" }}
        animate={{ y: [0, 14, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/**
 * A floating speech-bubble glyph evoking the MeChat / MeEventos "Me" mark.
 */
export function BrandBubble({
  className = "",
  delay = 0,
  size = 56,
}: {
  className?: string;
  delay?: number;
  size?: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      initial={{ opacity: 0, scale: 0.7, y: 10 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      <motion.path
        d="M12 12h32a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H26l-10 8v-8h-4a8 8 0 0 1-8-8V20a8 8 0 0 1 8-8z"
        fill="var(--brand)"
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
      />
      <circle cx="22" cy="30" r="3" fill="white" />
      <circle cx="32" cy="30" r="3" fill="white" />
      <circle cx="42" cy="30" r="3" fill="white" />
    </motion.svg>
  );
}

/**
 * Animated marquee of brand glyphs, like a subtle brand watermark band.
 */
export function BrandWatermark({ className = "" }: { className?: string }) {
  const dots = Array.from({ length: 14 });
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <motion.div
        className="absolute inset-x-0 top-1/2 flex gap-16 -translate-y-1/2 opacity-[0.08]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {[...dots, ...dots].map((_, i) => (
          <span key={i} className="font-display text-[140px] font-bold whitespace-nowrap text-white">
            MeEventos •
          </span>
        ))}
      </motion.div>
    </div>
  );
}
