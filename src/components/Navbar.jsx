import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export function BrandLogo() {
  return (
    <a className="brand-lockup" href="#home" aria-label="MECHVANTA home">
      <span className="brand-emblem" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 64 64" fill="none">
          <path
            d="M12 48V16L32 36L52 16V48"
            stroke="#0057FF"
            strokeWidth="5.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <circle cx="32" cy="16" r="4" fill="#E6391A" />
          <path d="M12 48H21M43 48H52" stroke="#0B1320" strokeWidth="4" />
        </svg>
      </span>
      <span className="brand-text">
        <strong>MECHVANTA</strong>
        <span>ENGINEERING BEYOND OEM</span>
      </span>
    </a>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', ...NAV_LINKS.map((l) => l.id), 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-32% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}>
        <div className="container nav-inner">
          <BrandLogo />

          <nav className="nav-desktop" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-link-indicator"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 32 }
                      }
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="nav-actions">
            <a className="btn btn--primary nav-cta" href="#contact">
              Discuss Requirement
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {!reducedMotion && (
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX }}
          aria-hidden="true"
        />
      )}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-drawer"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="mobile-drawer-link"
                onClick={handleLinkClick}
              >
                <span>{link.label}</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
            <a
              href="#contact"
              className="btn btn--primary"
              style={{ marginTop: 18, width: '100%' }}
              onClick={handleLinkClick}
            >
              Discuss Your Requirement
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
