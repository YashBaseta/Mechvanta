import { motion } from 'framer-motion';
import { INDUSTRIES } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function IndustriesSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="industries" id="industries">
      <div className="wrap industries-grid">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div className="eyebrow mono">05 / Where we work</div>
          <h2>Built for the realities of manufacturing.</h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: '#686d62' }}>
            Our engineering approach is relevant to teams working with machinery,
            assemblies, components and production equipment. Every enquiry is reviewed on
            its own technical merits.
          </p>
        </motion.div>

        <div className="industry-items">
          {INDUSTRIES.map((industry, idx) => (
            <motion.div
              key={industry}
              className="industry-item"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.35,
                delay: reducedMotion ? 0 : idx * 0.045,
              }}
            >
              <span>{industry}</span>
              <span aria-hidden="true">↗</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
