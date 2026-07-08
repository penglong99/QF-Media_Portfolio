import { motion } from 'framer-motion';
import SEO from '@/components/ui/SEO';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import PageHeader from '@/components/layout/PageHeader';
import Team from '@/components/sections/Team';
import ContactCTA from '@/components/sections/ContactCTA';
import { values, stats } from '@/data/values';
import { useCountUp } from '@/hooks/useCountUp';
import HuyImage from '@/assets/Huy_Mouyheng.png';

function StatBlock({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: animated } = useCountUp(value);
  return (
    <div ref={ref} className="border-l border-white/10 pl-5">
      <div className="font-display text-5xl text-white">
        {animated}
        {suffix}
      </div>
      <div className="mt-2 font-mono text-xs tracking-[0.2em] text-white/45 uppercase">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <>
      <SEO
        title="About"
        description="Learn about QF-Media's story, values, and the small senior team behind every project."
      />

      <PageHeader
        eyebrow="About QF-Media"
        title="Fast is our promise. Quality is our standard."
        description="We started QF-Media in 2026. Our mission is to help clients showcase their events and stories through creative and impactful media production. With a dedicated team of experienced professionals and state-of-the-art equipment, QF Media brings your vision to life with precision, creativity, and excellence."
      />

      {/* Story */}
      <section className="py-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="qf-viewfinder rounded-2xl overflow-hidden border border-white/10"
            >
              <img
                src={HuyImage}
                alt="Huy Mouyheng"
                className="h-[420px] w-full object-cover object-top sm:h-[520px]"
                loading="lazy"
              />
              <span className="vf-br" aria-hidden="true" />
            </motion.div>

            <div>
              <SectionHeading
                eyebrow="00:01 — Our Story"
                title="From a one-person edit suite to a full creative studio."
              />
              <div className="mt-6 space-y-5 text-white/60 leading-relaxed">
                <p>
                  QF-Media is a creative media team specializing in Photography, Photoshoots, Videography, and Live Streaming services. Founded by Ms. Huy Mouyheng and officially launched on June 6, 2026, we are committed to delivering high-quality visual content that captures every important moment with creativity and professionalism.
                </p>
                <p>
                  Today the team spans video production, branding, photography, motion design, and web —
                  but the founding principle hasn't changed: senior people on every project, no exceptions.
                </p>
                <p>
                  We work with founders, marketing teams, and agencies who need creative work that performs
                  as well as it looks, and we measure our own success by whether clients come back for the
                  next project.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Mission / Vision */}
      <section className="py-24 bg-surface border-y border-white/5">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <GlassCard>
              <span className="qf-eyebrow">Mission</span>
              <p className="mt-5 text-2xl leading-snug text-white">
                Make every brand we touch impossible to scroll past.
              </p>
            </GlassCard>
            <GlassCard>
              <span className="qf-eyebrow">Vision</span>
              <p className="mt-5 text-2xl leading-snug text-white">
                To be the studio ambitious brands call before they call anyone else.
              </p>
            </GlassCard>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="00:02 — How We Work" title="The principles behind every project." align="center" className="!mx-auto" />

          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <motion.div
                key={value.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
              >
                <GlassCard className="h-full">
                  <value.icon className="text-2xl text-accent" />
                  <h3 className="mt-5 text-lg text-white">{value.title}</h3>
                  <p className="mt-2 text-sm text-white/55 leading-relaxed">{value.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </Container>
      </section>

      <Team />
      <ContactCTA />
    </>
  );
}
