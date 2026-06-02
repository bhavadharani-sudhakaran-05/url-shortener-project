import { motion } from 'framer-motion';

export default function AnimatedButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  icon: Icon = null,
  ...props
}) {
  const baseClass = `btn-${variant} ${`btn-${size === 'sm' ? 'small' : 'small'}`}`;

  const variantClass = {
    primary: 'bg-gradient-to-r from-purple to-cyan text-white shadow-purple hover:shadow-glow',
    secondary: 'bg-gradient-to-r from-cyan to-green text-white shadow-cyan',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:bg-opacity-10',
    ghost: 'text-primary hover:bg-primary hover:bg-opacity-10',
  }[variant];

  const sizeClass = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  }[size];

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled}
      className={`
        font-semibold rounded-lg flex items-center justify-center gap-2
        transition-all duration-300 relative overflow-hidden
        ${variantClass} ${sizeClass} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Shine effect */}
      <motion.div
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20"
      />

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {Icon && <Icon size={18} />}
        {children}
      </span>
    </motion.button>
  );
}
