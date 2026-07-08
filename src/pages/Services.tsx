import { motion } from 'framer-motion';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import PageHeader from '@/components/layout/PageHeader';
import ContactCTA from '@/components/sections/ContactCTA';
import { services } from '@/data/services';
import { processSteps } from '@/data/values';
import { FiCheck } from 'react-icons/fi';

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Explore QF-Media's services: video production, branding, photography, web design, social media, and motion graphics."
      />

      <PageHeader
        eyebrow="What We Do"
        title="The Services We Provide"
        description="At QF-Media, we provide professional Photography, Photoshoots, Videography, and Live Streaming services. We are dedicated to capturing every special moment with creativity, high-quality production, and attention to detail, helping individuals, businesses, and organizations bring their stories to life.
"
      />

      {/* Service list */}
      <section className="py-24">
        <Container>
          <div className="space-y-24">
            {services.map((service, i) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                id={service.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="qf-viewfinder rounded-2xl border border-white/10 bg-card p-10 sm:p-14">
                    <span className="font-mono text-xs tracking-[0.25em] text-accent">{service.timecode}</span>
                    <service.icon className="mt-6 text-4xl text-accent" />
                    <h2 className="mt-6 text-3xl text-white">{service.title}</h2>
                    <span className="vf-br" aria-hidden="true" />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-lg text-white/70 leading-relaxed">{service.description}</p>
                  <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-white/60">
                        <FiCheck className="mt-0.5 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      {/* Process timeline */}
      <section className="py-24 bg-surface border-y border-white/5">
        <Container>
          <SectionHeading
            eyebrow="00:07 — Our Process"
            title="How a project moves from brief to launch."
            description="Timestamps from a typical mid-size production, start to finish."
            align="center"
            className="!mx-auto"
          />

          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="relative border-t border-white/10 pt-6"
              >
                <span className="absolute -top-px left-0 h-px w-10 bg-accent" />
                <span className="font-mono text-[11px] tracking-[0.1em] text-accent/80">{step.timecode}</span>
                <h3 className="mt-3 text-xl text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-white/55 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
