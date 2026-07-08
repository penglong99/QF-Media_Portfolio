import type { ReactNode, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
  to?: string;
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  'aria-label'?: string;
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-accent text-background hover:shadow-glow-accent hover:bg-accent-glow',
  secondary: 'bg-card text-white hover:bg-card-light border border-white/10',
  outline: 'bg-transparent text-white border border-white/25 hover:border-accent hover:text-accent',
  ghost: 'bg-transparent text-white hover:text-accent',
};

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed';

export default function Button({
  children,
  variant = 'primary',
  className = '',
  icon,
  to,
  href,
  type = 'button',
  disabled,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = `${baseClasses} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="text-base">{icon}</span>}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} {...rest}>
          {content}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
          {content}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
      {...rest}
    >
      {content}
    </motion.button>
  );
}
