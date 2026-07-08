import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

export default function ContactCTA() {
  return (
    <section className="py-28 lg:py-36">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-white/10 px-8 py-20 text-center sm:px-16"
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#0f1d33] via-[#14253d] to-[#1b3a68]" />
          <div className="absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[140px]" />

          <span className="qf-eyebrow !mx-auto !inline-flex justify-center">00:06 — Let's Talk</span>
          <h2 className="mx-auto mt-6 max-w-2xl font-display text-4xl sm:text-6xl leading-[1.05] text-white">
            Got a brand worth telling a story about?
          </h2>
          <p className="mx-auto mt-6 max-w-md text-base text-white/60 leading-relaxed">
            Tell us about the project. We'll get back to you within one business day with next steps.
          </p>
          <div className="mt-10 flex justify-center">
            <Button to="/contact" variant="primary" icon={<FiArrowRight />}>
              Start a Project
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
