import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { portfolioItems } from '@/data/portfolio';

const featured = portfolioItems.filter((item) => item.featured).slice(0, 3);

export default function PortfolioPreview() {
  return (
    <section className="py-28 lg:py-36">
      <Container>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="00:03 — Selected Work"
            title="A few projects we're proud of."
            description="A small sample of recent work across video, branding, and digital. Browse the full reel for the complete catalog."
          />
          <div className="shrink-0">
            <Button to="/portfolio" variant="outline" icon={<FiArrowRight />}>
              Full Portfolio
            </Button>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={i === 0 ? 'md:col-span-2 md:row-span-2' : ''}
            >
              <Link
                to="/portfolio"
                className={`qf-viewfinder group relative block overflow-hidden rounded-2xl border border-white/10 ${
                  i === 0 ? 'aspect-[4/3] md:aspect-auto md:h-full' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <span className="font-mono text-[10px] tracking-[0.25em] text-accent uppercase">
                    {item.category}
                  </span>
                  <h3 className="mt-2 flex items-center gap-2 text-xl text-white">
                    {item.title}
                    <FiArrowUpRight className="opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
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
