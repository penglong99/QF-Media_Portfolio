import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { stats } from '@/data/values';
import { useCountUp } from '@/hooks/useCountUp';
import heroPic from '@/assets/hero-pic.png';

function StatCounter({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { ref, value: animated } = useCountUp(value);
  return (
    <div ref={ref}>
      <div className="font-display text-5xl text-accent">
        {animated}
        {suffix}
      </div>
      <div className="mt-2 font-mono text-xs tracking-[0.2em] text-white/45 uppercase">{label}</div>
    </div>
  );
}

export default function AboutPreview() {
  return (
    <section className="py-28 lg:py-36">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image stack */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="qf-viewfinder rounded-2xl overflow-hidden border border-white/10">
              <img
                src={heroPic}
                alt="QF-Media production crew on set"
                className="h-[480px] w-full object-cover sm:h-[560px]"
                loading="lazy"
              />
              <span className="vf-br" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-8 -right-6 hidden w-56 rounded-xl border border-white/10 bg-card/90 p-5 backdrop-blur-md shadow-glass sm:block">
              <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase">QF. 2026</p>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">
                Independent, founder-led, and based in Pnom Penh.
              </p>
            </div>
          </motion.div>

          {/* Copy */}
          <div>
            <SectionHeading
              eyebrow="00:01 — About QF-Media"
              title="A studio built around one idea: make it worth watching."
              description="QF-Media is a full-service creative agency. We pair cinematic production with sharp strategy, so the work doesn't just look good — it earns attention and holds it."
            />

            {/* <div className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((stat) => (
                <StatCounter key={stat.id} value={stat.value} suffix={stat.suffix} label={stat.label} />
              ))}
            </div> */}

            <div className="mt-12">
              <Button to="/about" variant="secondary" icon={<FiArrowRight />}>
                More About Us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
