import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/mechvantaData';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import ServiceAnimation from './ServiceAnimations';
import { ScrollSectionHeader } from './ScrollPrimitives';

export default function ServicesSection({ onSelectService }) {
  const reducedMotion = usePrefersReducedMotion();

  const handleAction = (service) => {
    if (service.targetSection === '#cad') {
      const target = document.getElementById('cad');
      target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      return;
    }
    onSelectService?.(service.serviceSelectValue);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <section id="services" className="section-band section-band--void bg-blueprint-grid">
      <div className="container">
        <ScrollSectionHeader
          eyebrow="ENGINEERING SERVICES"
          title={
            <>
              Engineering challenges.
              <br />
              Practical ways forward.
            </>
          }
          copy="From unavailable OEM support to complex CAD design and custom software tools, every service is structured around solving real industrial bottlenecks."
        />

        <div className="services-grid">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              className="service-card"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: reducedMotion ? 0 : 0.52,
                delay: reducedMotion ? 0 : (index % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="service-card-head">
                <span className="service-index">{service.index}</span>
                <span>{service.shortLabel.toUpperCase()}</span>
              </div>

              <div className="service-visual-box">
                <ServiceAnimation type={service.visualType} reducedMotion={reducedMotion} />
              </div>

              <h3>{service.title}</h3>
              <p className="service-summary">{service.summary}</p>

              <ul className="service-deliverables">
                {service.deliverables.map((item, dIdx) => (
                  <motion.li
                    key={item}
                    initial={reducedMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.3,
                      delay: reducedMotion ? 0 : 0.15 + dIdx * 0.06,
                    }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>

              <button
                type="button"
                className="service-action-btn"
                onClick={() => handleAction(service)}
              >
                <span>{service.ctaLabel}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
