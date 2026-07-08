import { motion } from 'framer-motion';
import Container from '@/components/ui/Container';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative pt-44 pb-24 overflow-hidden border-b border-white/5">
      {/* ambient backdrop */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.04),transparent_55%)]" />
      </div>

      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="qf-eyebrow">{eyebrow}</span>
          <h1 className="mt-5 max-w-3xl text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-white">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-xl text-base sm:text-lg text-white/60 leading-relaxed">{description}</p>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
