import { motion, useInView, useMotionValue, useTransform, animate, type Variants } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ---------- CountUp ---------- */
export function CountUp({
  value,
  suffix = "",
  prefix = "",
  decimals = 0,
  duration = 1.6,
  locale = "pt-BR",
  className,
}: {
  value: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  duration?: number;
  locale?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const format = (n: number) =>
    decimals > 0
      ? n.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
      : Math.round(n).toLocaleString(locale);
  const [display, setDisplay] = useState(format(0));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(format(latest)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, duration, decimals, locale]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

/* ---------- AnimatedBarH (horizontal, width) ---------- */
export function AnimatedBarH({
  percent,
  className = "bg-brand",
  delay = 0,
}: {
  percent: number;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
      <motion.div
        className={`h-full rounded-full ${className}`}
        initial={{ width: 0 }}
        animate={inView ? { width: `${percent}%` } : { width: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
      />
    </div>
  );
}

/* ---------- AnimatedBarV (vertical, height) ---------- */
export function AnimatedBarV({
  percent,
  className = "bg-brand",
  delay = 0,
}: {
  percent: number;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  return (
    <div ref={ref} className="w-full h-full flex items-end">
      <motion.div
        className={`w-full rounded-t-md ${className}`}
        initial={{ height: 0 }}
        animate={inView ? { height: `${percent}%` } : { height: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay }}
        style={{ transformOrigin: "bottom" }}
      />
    </div>
  );
}

/* ---------- AnimatedDonut ---------- */
export function AnimatedDonut({ percent }: { percent: number }) {
  const r = 32;
  const c = 2 * Math.PI * r;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const mv = useMotionValue(0);
  const dash = useTransform(mv, (v) => c - (v / 100) * c);
  const [num, setNum] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, percent, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (l) => setNum(Math.round(l)),
    });
    return () => controls.stop();
  }, [inView, percent, mv]);

  return (
    <div ref={ref} className="relative h-24 w-24">
      <svg viewBox="0 0 80 80" className="h-24 w-24 -rotate-90">
        <circle cx="40" cy="40" r={r} stroke="currentColor" strokeWidth="10" fill="none" className="text-muted" />
        <motion.circle
          cx="40"
          cy="40"
          r={r}
          stroke="currentColor"
          strokeWidth="10"
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={dash}
          strokeLinecap="round"
          className="text-brand"
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-xl font-bold">{num}%</span>
      </div>
    </div>
  );
}

/* ---------- RevealUp (slide-up + fade, once) ---------- */
export function RevealUp({
  children,
  delay = 0,
  y = 48,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Stagger container / item ---------- */
const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

export function Stagger({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerChild}>
      {children}
    </motion.div>
  );
}
