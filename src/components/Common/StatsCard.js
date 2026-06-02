import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function StatsCard({ icon: Icon, label, value, unit = '', change = null, gradient = 'primary' }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 2;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, (duration * 1000) / steps);
    return () => clearInterval(timer);
  }, [value]);

  const gradientClass = gradient === 'primary'
    ? 'var(--primary-gradient)'
    : gradient === 'secondary'
    ? 'var(--secondary-gradient)'
    : 'var(--accent-gradient)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -5 }}
      className="glass p-6 rounded-xl cursor-pointer overflow-hidden relative group"
    >
      {/* Animated background gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
        style={{ background: gradientClass }}
      />

      <div className="relative z-10">
        {/* Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
          className="mb-3 inline-block p-3 rounded-lg"
          style={{
            background: gradientClass,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {Icon && <Icon size={24} />}
        </motion.div>

        {/* Label */}
        <p className="text-sm text-text-muted mb-2 font-medium">{label}</p>

        {/* Value */}
        <div className="flex items-baseline gap-2 mb-3">
          <h3 className="text-3xl font-bold gradient-text">
            {displayValue.toLocaleString()}
          </h3>
          {unit && <span className="text-sm text-text-secondary">{unit}</span>}
        </div>

        {/* Change indicator */}
        {change && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`text-sm font-medium flex items-center gap-1 ${
              change > 0 ? 'text-success-light' : 'text-error-light'
            }`}
          >
            <span>{change > 0 ? '↑' : '↓'}</span>
            <span>{Math.abs(change)}% vs last week</span>
          </motion.div>
        )}
      </div>

      {/* Hover glow effect */}
      <div
        className="absolute -top-1/2 -right-1/2 w-full h-full rounded-full opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-300"
        style={{ background: gradientClass }}
      />
    </motion.div>
  );
}
