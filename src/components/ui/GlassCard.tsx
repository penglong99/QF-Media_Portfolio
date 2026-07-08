import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  viewfinder?: boolean;
  hoverLift?: boolean;
}

export default function GlassCard({
  children,
  className = '',
  viewfinder = true,
  hoverLift = true,
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -6 } : undefined}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`qf-glass rounded-2xl p-6 sm:p-8 ${viewfinder ? 'qf-viewfinder' : ''} ${className}`}
    >
      {children}
      {viewfinder && <span className="vf-br" aria-hidden="true" />}
    </motion.div>
  );
}
