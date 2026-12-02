import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { ABOUT_PRINCIPLES } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function AboutSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="about" className="section-band section-band--paper bg-paper-grid">
      <div className="container about-grid">
        <motion.div
          className="about-blueprint-panel"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.68rem',
              color: '#0057FF',
              fontWeight: 600,
              marginBottom: 14,
            }}
          >
            <span>MECHVANTA // ENGINEERING ARCHITECTURE</span>
            <span>DISCIPLINE MATRIX</span>
          </div>

          <svg viewBox="0 0 380 250" width="100%" height="250" role="img" aria-label="Intersection of mechanical engineering, CAD design, and custom software automation">
            <defs>
              <pattern id="about-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,87,255,0.08)" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="380" height="250" fill="#F8FAFC" rx="6" />
            <rect width="380" height="250" fill="url(#about-grid)" rx="6" />

            {/* Three engineering capability rings animated on scroll */}
            <motion.circle
              cx="150"
              cy="105"
              r="64"
              fill="rgba(0,87,255,0.07)"
              stroke="#0057FF"
              strokeWidth="1.5"
              initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reducedMotion ? 0 : 0.9, ease: 'easeOut' }}
            />
            <motion.circle
              cx="230"
              cy="105"
              r="64"
              fill="rgba(230,57,26,0.06)"
              stroke="#E6391A"
              strokeWidth="1.5"
              initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.15, ease: 'easeOut' }}
            />
            <motion.circle
              cx="190"
              cy="162"
              r="64"
              fill="rgba(5,150,105,0.07)"
              stroke="#059669"
              strokeWidth="1.5"
              initial={reducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: reducedMotion ? 0 : 0.9, delay: reducedMotion ? 0 : 0.3, ease: 'easeOut' }}
            />

            <text x="112" y="88" textAnchor="middle" fill="#0B1320" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
              MECHANICAL
            </text>
            <text x="112" y="102" textAnchor="middle" fill="#0057FF" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
              DESIGN
            </text>

            <text x="268" y="88" textAnchor="middle" fill="#0B1320" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
              CAD
            </text>
            <text x="268" y="102" textAnchor="middle" fill="#E6391A" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
              WORKFLOWS
            </text>

            <text x="190" y="196" textAnchor="middle" fill="#0B1320" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
              CUSTOM
            </text>
            <text x="190" y="210" textAnchor="middle" fill="#059669" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
              AUTOMATION
            </text>

            {/* Center Convergence Node */}
            <motion.circle
              cx="190"
              cy="122"
              r="18"
              fill="#FFFFFF"
              stroke="#0057FF"
              strokeWidth="2"
              animate={reducedMotion ? {} : { r: [16, 20, 16] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <text x="190" y="125" textAnchor="middle" fill="#0B1320" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono">
              SOLUTION
            </text>
          </svg>

          <div
            style={{
              marginTop: 14,
              paddingTop: 12,
              borderTop: '1px solid #DCE4EF',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.7rem',
              color: '#475569',
            }}
          >
            <span>ORIGIN: AHMEDABAD, INDIA</span>
            <span>MODEL: OEM-INDEPENDENT</span>
          </div>
        </motion.div>

        <motion.div
          className="about-copy"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow eyebrow--dark">ABOUT MECHVANTA</span>
          <h2>
            Engineering understanding meets custom problem-solving.
          </h2>
          <p>
            MECHVANTA is built to support companies that need dependable mechanical
            engineering and CAD automation assistance. Rather than pushing preset templates,
            we start by understanding the customer&apos;s real operating constraint before
            proposing engineering work.
          </p>
          <p>
            Our approach brings together practical mechanical design judgment, structured
            CAD modelling workflows, and custom software development so engineering teams
            can solve both urgent machine problems and repetitive CAD tasks.
          </p>

          <ul className="about-principles">
            {ABOUT_PRINCIPLES.map((principle, idx) => (
              <motion.li
                key={principle}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.4,
                  delay: reducedMotion ? 0 : 0.1 + idx * 0.08,
                }}
              >
                <CheckCircle2
                  size={18}
                  color="#0057FF"
                  style={{ flexShrink: 0, marginTop: 2 }}
                  aria-hidden="true"
                />
                <span>{principle}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
