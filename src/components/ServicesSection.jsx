import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function ServicesSection({ onSelectService }) {
  const reducedMotion = usePrefersReducedMotion();

  const handleRowClick = (cap) => {
    onSelectService?.(cap.serviceValue);
    document.getElementById('contact')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="services" id="services">
      <div className="wrap">
        <motion.div
          className="section-head"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.55 }}
        >
          <div>
            <div className="eyebrow mono">02 / What we do</div>
            <h2>
              Three capabilities.
              <br />
              One practical purpose.
            </h2>
          </div>
          <p>
            Focused support for manufacturers, machine builders and maintenance teams—based
            on the information, equipment and requirements available for each project.
          </p>
        </motion.div>

        <div className="service-list">
          {CAPABILITIES.map((cap, idx) => (
            <motion.div
              key={cap.no}
              className="service"
              role="button"
              tabIndex={0}
              onClick={() => handleRowClick(cap)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleRowClick(cap);
                }
              }}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: reducedMotion ? 0 : 0.48,
                delay: reducedMotion ? 0 : idx * 0.08,
              }}
            >
              <div className="service-no">{cap.no}</div>
              <h3>{cap.title}</h3>
              <p>{cap.description}</p>
              <div className="service-arrow" aria-hidden="true">↗</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
