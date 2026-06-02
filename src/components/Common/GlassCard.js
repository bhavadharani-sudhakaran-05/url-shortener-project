import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  onClick = null,
  hoverEffect = true,
  animation = true,
  ...props
}) {
  return (
    <motion.div
      initial={animation ? { opacity: 0, y: 20 } : undefined}
      animate={animation ? { opacity: 1, y: 0 } : undefined}
      transition={animation ? { duration: 0.5 } : undefined}
      whileHover={hoverEffect ? { y: -4 } : undefined}
      onClick={onClick}
      className={`glass p-6 rounded-xl transition-all duration-300 cursor-pointer ${
        hoverEffect ? 'hover:border-cyan hover:shadow-cyan' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
