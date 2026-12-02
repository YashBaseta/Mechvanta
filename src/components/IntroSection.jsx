import { motion } from 'framer-motion';
import { VALUE_PILLARS } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function IntroSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section id="intro" className="section-band section-band--obsidian">
      <div className="container intro-layout">
        <motion.div
          className="intro-statement"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="eyebrow">INDEPENDENT ENGINEERING SUPPORT</span>
          <h2>
            Built for teams that cannot wait for an unavailable OEM.
          </h2>
          {!reducedMotion && (
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              style={{
                height: 2,
                width: 68,
                background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-signal))',
                transformOrigin: '0% 50%',
              }}
            />
          )}
          <p>
            Industrial operations frequently face discontinued assemblies, unresponsive
            equipment suppliers, incomplete legacy drawings, or repetitive CAD bottlenecks.
            MECHVANTA works directly with your engineering and maintenance teams to understand
            the mechanical constraint and build a practical way forward.
          </p>
          <p>
            Instead of forcing a one-size-fits-all template, every engagement begins with
            your actual machine, drawing, physical sample, or CAD workflow.
          </p>
        </motion.div>

        <div className="pillars-grid">
          {VALUE_PILLARS.map((pillar, index) => (
            <motion.article
              key={pillar.code}
              className="pillar-card"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="pillar-top">
                <span>PILLAR {pillar.code}</span>
                <span>{pillar.metricLabel}</span>
              </div>
              {!reducedMotion && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                  style={{
                    height: 1.5,
                    background: 'rgba(0, 87, 255, 0.25)',
                    transformOrigin: '0% 50%',
                  }}
                />
              )}
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
