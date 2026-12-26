"use client";

import { AnimatePresence, animate, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

/** Fades and lifts its children in when they scroll into view. */
export function Reveal({ children, delay = 0, y = 18, className }: { children: ReactNode; delay?: number; y?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.6, ease, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

/** A list whose items arrive one after another. */
const listVariants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const itemVariants = { hidden: { opacity: 0, y: 22, scale: 0.98 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } } };

export function Stagger({ children, className, as = "ul" }: { children: ReactNode; className?: string; as?: "ul" | "div" }) {
  const reduce = useReducedMotion();
  const props = { className, initial: reduce ? false : ("hidden" as const), whileInView: "show", viewport: { once: true, margin: "-40px" as const }, variants: listVariants };
  return as === "ul" ? <motion.ul {...props}>{children}</motion.ul> : <motion.div {...props}>{children}</motion.div>;
}

export function StaggerItem({ children, className, as = "li" }: { children: ReactNode; className?: string; as?: "li" | "div" }) {
  return as === "li" ? (
    <motion.li className={className} variants={itemVariants}>{children}</motion.li>
  ) : (
    <motion.div className={className} variants={itemVariants}>{children}</motion.div>
  );
}

/** Gentle endless bob, used for doodles and floating labels. */
export function Float({ children, className, amount = 8, duration = 5, delay = 0, rotate = 0 }: { children: ReactNode; className?: string; amount?: number; duration?: number; delay?: number; rotate?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -amount, 0], rotate: [0, rotate, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/** A hand-drawn illustration: pops in on scroll, then floats. */
export function Doodle({ src, w, h, className, alt = "", delay = 0, invert = false, priority = false }: { src: string; w: number; h: number; className?: string; alt?: string; delay?: number; invert?: boolean; priority?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, scale: 0.9, rotate: -3 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduce ? 0 : 0.8, ease, delay: reduce ? 0 : delay }}
    >
      <Float amount={7} duration={6} delay={delay}>
        <Image src={src} alt={alt} width={w} height={h} priority={priority} className={"h-auto w-full select-none" + (invert ? " invert" : "")} draggable={false} />
      </Float>
    </motion.div>
  );
}

/** Hand-drawn arrow whose stroke draws itself in. */
const arrowPaths = {
  right: { d: "M4 30 C 30 6, 62 8, 86 26", head: "M74 16 L 87 27 L 71 31" },
  left: { d: "M86 30 C 60 6, 28 8, 4 26", head: "M16 16 L 3 27 L 19 31" },
  down: { d: "M10 4 C 4 30, 22 52, 46 60", head: "M34 50 L 47 61 L 32 66" },
  curl: { d: "M4 10 C 30 4, 46 26, 30 34 C 18 40, 20 18, 44 20 C 64 22, 76 36, 86 48", head: "M74 44 L 87 49 L 79 37" },
};

export function Arrow({ dir = "right", className, delay = 0.3 }: { dir?: keyof typeof arrowPaths; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  const p = arrowPaths[dir];
  const draw = {
    initial: reduce ? false : { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true },
  } as const;
  return (
    <svg viewBox="0 0 90 70" fill="none" stroke="#0E0E0E" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <motion.path d={p.d} {...draw} transition={{ duration: reduce ? 0 : 0.9, ease: "easeInOut", delay: reduce ? 0 : delay }} />
      <motion.path d={p.head} {...draw} transition={{ duration: reduce ? 0 : 0.3, delay: reduce ? 0 : delay + 0.85 }} />
    </svg>
  );
}

/** Pastel highlighter band that sweeps in behind words. */
export function Highlight({ children, delay = 0.35, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <span className={"relative inline-block sm:whitespace-nowrap " + className}>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-[-6px] bottom-[6%] top-[18%] origin-left rounded-[10px] bg-[linear-gradient(90deg,#F8C8D4_0%,#E6D3F2_50%,#C7DCFF_100%)]"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 0.8, ease, delay: reduce ? 0 : delay }}
      />
      <span className="relative">{children}</span>
    </span>
  );
}

/** Small outlined label that floats next to things. */
export function FloatPill({ children, className = "", delay = 0, rotate = -3 }: { children: ReactNode; className?: string; delay?: number; rotate?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={"absolute z-10 " + className}
      initial={reduce ? false : { opacity: 0, y: 10, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: reduce ? 0 : 0.5, ease, delay: reduce ? 0 : delay }}
    >
      <Float amount={6} duration={4.5} delay={delay} rotate={rotate / 3}>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3.5 py-1.5 text-[13px] font-medium text-ink shadow-block" style={{ transform: "rotate(" + rotate + "deg)" }}>
          {children}
        </span>
      </Float>
    </motion.div>
  );
}

/** Counts up from 0 when it scrolls into view. */
export function CountUp({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref}>
      {prefix}
      {v}
      {suffix}
    </span>
  );
}

/** Thin progress bar showing how far down the page you are. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-[linear-gradient(90deg,#F2A7BB,#B9A7F2,#9DBDFF)]" style={{ scaleX: x }} />;
}

/** Endless horizontal ticker. */
export function Marquee({ items }: { items: ReactNode[] }) {
  return (
    <div className="ne-marquee relative overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="ne-marquee-track flex w-max gap-3">
        {[...items, ...items].map((it, i) => (
          <span key={i} aria-hidden={i >= items.length} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-[14px] text-ink shadow-block">
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Round button that appears after scrolling and takes you back to the top. */
export function BackToTop() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const ring = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setShow(y > 600));
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.8 }}
          whileHover={reduce ? undefined : { y: -4 }}
          whileTap={reduce ? undefined : { scale: 0.92 }}
          transition={{ duration: reduce ? 0 : 0.3, ease }}
          className="group fixed bottom-5 right-5 z-[70] flex h-14 w-14 items-center justify-center rounded-full bg-ink text-white shadow-[4px_4px_0_0_#F2A7BB] sm:bottom-8 sm:right-8"
        >
          <svg viewBox="0 0 56 56" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="28" cy="28" r="25" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="2.5" />
            <motion.circle cx="28" cy="28" r="25" fill="none" stroke="#F8C8D4" strokeWidth="2.5" strokeLinecap="round" style={{ pathLength: ring }} />
          </svg>
          <svg viewBox="0 0 24 24" className="relative h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 19V5M5 12l7-7 7 7" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
