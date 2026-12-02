import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const RULER_SECTIONS = [
  { id: 'home', code: '01', label: 'HERO' },
  { id: 'intro', code: '02', label: 'IDENTITY' },
  { id: 'services', code: '03', label: 'SERVICES' },
  { id: 'cad', code: '04', label: 'CAD LAB' },
  { id: 'industries', code: '05', label: 'SECTORS' },
  { id: 'process', code: '06', label: 'PROCESS' },
  { id: 'portfolio', code: '07', label: 'DEMOS' },
  { id: 'about', code: '08', label: 'ABOUT' },
  { id: 'contact', code: '09', label: 'ENQUIRY' },
];

export function ScrollSectionHeader({
  eyebrow,
  title,
  copy,
  eyebrowDark = false,
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <motion.div
      className="section-header"
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <span className={`eyebrow ${eyebrowDark ? 'eyebrow--dark' : ''}`}>
          {eyebrow}
        </span>
        <h2 className="section-header-title">{title}</h2>
        {!reducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{
              height: 2,
              width: 72,
              marginTop: 14,
              background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-signal))',
              transformOrigin: '0% 50%',
            }}
          />
        )}
      </div>
      {copy && <p className="section-header-copy">{copy}</p>}
    </motion.div>
  );
}

export function ScrollRulerRail() {
  const [activeId, setActiveId] = useState('home');
  const [percent, setPercent] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setPercent(Math.round(latest * 100));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  useEffect(() => {
    const elements = RULER_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentSection =
    RULER_SECTIONS.find((s) => s.id === activeId) || RULER_SECTIONS[0];

  return (
    <aside
      className="scroll-ruler-rail"
      aria-label="Section scroll progress indicator"
    >
      <div className="scroll-ruler-badge">
        <span>{currentSection.code}</span>
        <strong>{currentSection.label}</strong>
      </div>

      <div className="scroll-ruler-track">
        <motion.div
          className="scroll-ruler-fill"
          style={reducedMotion ? { scaleY: percent / 100 } : { scaleY: smoothProgress }}
        />
        {RULER_SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`scroll-ruler-tick ${isActive ? 'scroll-ruler-tick--active' : ''}`}
              title={`${sec.code} ${sec.label}`}
              aria-label={`Jump to ${sec.label}`}
            />
          );
        })}
      </div>

      <span className="scroll-ruler-pct">{String(percent).padStart(2, '0')}%</span>
    </aside>
  );
}
