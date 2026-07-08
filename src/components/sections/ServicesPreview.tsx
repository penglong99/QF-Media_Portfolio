import { motion } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { services } from '@/data/services';

export default function ServicesPreview() {
  return (
    <section className="py-28 lg:py-36 bg-surface border-y border-white/5">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="00:02 — What We Do"
            title="Six disciplines, one creative team."
            description="Every service is handled in-house, by people who collaborate daily — not a patchwork of freelancers stitched together per project."
          />
          <div className="shrink-0">
            <Button to="/services" variant="outline" icon={<FiArrowRight />}>
              All Services
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                to="/services"
                className="qf-viewfinder group flex h-full flex-col justify-between bg-background p-8 transition-colors hover:bg-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.25em] text-accent/70">
                      {service.timecode}
                    </span>
                    <service.icon className="text-2xl text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-6 text-2xl text-white">{service.title}</h3>
                  <p className="mt-3 text-sm text-white/55 leading-relaxed">{service.shortDescription}</p>
                </div>
                <div className="mt-8 flex items-center gap-1.5 text-xs font-medium text-white/40 transition-colors group-hover:text-accent">
                  Learn more <FiArrowUpRight />
                </div>
                <span className="vf-br" aria-hidden="true" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
