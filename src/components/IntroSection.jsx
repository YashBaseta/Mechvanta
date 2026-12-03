import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function IntroSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="intro" id="about">
      <motion.div
        className="wrap intro-grid"
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="eyebrow mono">01 / Who we are</div>
        <div>
          <h2>Engineering problems don&apos;t wait for the perfect conditions.</h2>
          <p>
            MECHVANTA is an independent engineering initiative built to help industrial
            teams address practical mechanical design and production-support challenges.
            We work from the problem outward: understand the machine, review the available
            information, define a realistic scope and develop a useful engineering outcome.{' '}
            <strong>
              Our focus is not to replace your team. It is to add engineering capacity
              when you need it.
            </strong>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
