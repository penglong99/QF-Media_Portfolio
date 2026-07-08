import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import SectionHeading from '@/components/ui/SectionHeading';
import { testimonials } from '@/data/testimonials';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % testimonials.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const id = setInterval(next, 7000);
    return () => clearInterval(id);
  }, [next]);

  const current = testimonials[index];

  return (
    <section className="py-28 lg:py-36">
      <Container>
        <SectionHeading
          eyebrow="00:05 — Client Words"
          title="What it's like to work with us."
          align="center"
          className="!mx-auto"
        />

        <div className="relative mx-auto mt-16 max-w-3xl">
          <div className="qf-glass relative overflow-hidden rounded-3xl px-8 py-12 sm:px-16 sm:py-16">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <div className="flex justify-center gap-1 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className={i < current.rating ? 'fill-accent' : 'opacity-25'} size={14} />
                  ))}
                </div>

                <p className="mt-6 text-xl sm:text-2xl leading-relaxed text-white/90 font-light">
                  “{current.quote}”
                </p>

                <div className="mt-8 flex items-center justify-center gap-3">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="h-11 w-11 rounded-full object-cover border border-white/15"
                  />
                  <div className="text-left">
                    <p className="text-sm text-white">{current.name}</p>
                    <p className="font-mono text-[10px] tracking-[0.15em] text-white/45 uppercase">
                      {current.role}, {current.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={prev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-accent"
            >
              <FiChevronLeft />
            </button>
            <div className="flex gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Show testimonial ${i + 1}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-6 bg-accent' : 'w-1.5 bg-white/20'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={next}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-accent hover:text-accent"
            >
              <FiChevronRight />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
