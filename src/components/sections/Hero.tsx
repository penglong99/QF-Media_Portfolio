import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';

const headline = ['We Make', 'Events', 'Worth Watching'];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const line = {
  hidden: { opacity: 0, y: '100%' },
  show: { opacity: 1, y: '0%', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-background">
      {/* Layered background: gradient base + optional video + grain + vignette */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#07111f] via-[#14253d] to-[#1d3b66]" />
        <div className="absolute -top-1/3 left-1/4 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[160px] animate-pulse-glow" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-accent/10 blur-[140px]" />

        <video
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          autoPlay
          muted
          loop
          playsInline
          // poster=""
        >
          <source src="/videos/hero-reel.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/30" />
        <div className="qf-grain" />
      </div>

      <Container className="relative z-10 pt-28">
        <motion.div initial="hidden" animate="show" variants={container} className="max-w-4xl">
          <motion.span variants={line} className="qf-eyebrow">
            QF-Media —  Fast delivery. Premium quality.
          </motion.span>

          <h1 className="mt-6 font-display text-[16vw] sm:text-7xl lg:text-[7.5rem] leading-[0.92] tracking-wide text-white">
            {headline.map((word) => (
              <span key={word} className="block overflow-hidden">
                <motion.span variants={line} className="block">
                  {word === 'Brands' ? <span className="qf-gradient-text">{word}</span> : word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={line} className="mt-8 max-w-md text-base sm:text-lg text-white/60 leading-relaxed">
            QF Media is a professional media service provider dedicated to delivering high-quality and fast visual content for events, organizations, businesses, and individuals.
          </motion.p>

          <motion.div variants={line} className="mt-10 flex flex-wrap items-center gap-4">
            <Button to="/contact" variant="primary" icon={<FiArrowRight />}>
              Start a Project
            </Button>
            <Button to="/portfolio" variant="outline" icon={<FiPlay />}>
              View Our Work
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="h-9 w-px bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>
    </section>
  );
}
