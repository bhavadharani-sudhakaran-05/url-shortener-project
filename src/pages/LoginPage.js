import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { AnimatedButton, GradientText } from '../components/Common';
import styles from './AuthPages.module.css';

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.email) {
      toast.error('Email is required');
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      toast.error('Please enter a valid email');
      return false;
    }
    if (!formData.password) {
      toast.error('Password is required');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      await login(formData.email, formData.password);
      toast.success('🎉 Login successful!', {
        style: {
          background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
          color: '#fff',
          border: '1px solid rgba(124, 58, 237, 0.3)',
        },
      });
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className={styles.container}>
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-purple rounded-full opacity-10 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-cyan rounded-full opacity-10 blur-3xl"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex items-center justify-center min-h-screen px-4 relative z-10"
      >
        {/* Form Card */}
        <motion.div
          variants={itemVariants}
          className="glass p-8 rounded-2xl w-full max-w-md border border-border-accent"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <div className="text-4xl mb-4">🔐</div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Welcome Back</h1>
            <p className="text-text-secondary">
              Login to your <span className="text-cyan font-semibold">LinkVault</span> account
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <motion.div variants={itemVariants}>
              <label htmlFor="email" className="block text-sm font-semibold mb-2 text-text-primary">
                Email Address
              </label>
              <motion.div
                animate={focusedField === 'email' ? { scale: 1.02 } : { scale: 1 }}
                className="relative"
              >
                <FiMail className="absolute left-3 top-3.5 text-text-muted" size={18} />
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-all duration-300"
                />
              </motion.div>
            </motion.div>

            {/* Password Input */}
            <motion.div variants={itemVariants}>
              <label htmlFor="password" className="block text-sm font-semibold mb-2 text-text-primary">
                Password
              </label>
              <motion.div
                animate={focusedField === 'password' ? { scale: 1.02 } : { scale: 1 }}
                className="relative"
              >
                <FiLock className="absolute left-3 top-3.5 text-text-muted" size={18} />
                <input
                  id="password"
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-all duration-300"
                />
              </motion.div>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants} className="pt-2">
              <AnimatedButton
                variant="primary"
                size="lg"
                type="submit"
                disabled={loading}
                onClick={handleSubmit}
                className="w-full"
                icon={FiArrowRight}
              >
                {loading ? 'Logging in...' : 'Login to Dashboard'}
              </AnimatedButton>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border-accent" />
            <span className="text-text-muted text-sm">New to LinkVault?</span>
            <div className="flex-1 h-px bg-border-accent" />
          </motion.div>

          {/* Sign Up Link */}
          <motion.div variants={itemVariants} className="text-center">
            <p className="text-text-secondary">
              Don't have an account?{' '}
              <Link
                to="/signup"
                className="text-primary hover:text-cyan font-semibold transition-colors"
              >
                Sign Up Free
              </Link>
            </p>
          </motion.div>

          {/* Footer Note */}
          <motion.div variants={itemVariants} className="mt-6 pt-6 border-t border-border-accent">
            <p className="text-xs text-text-muted text-center">
              By logging in, you agree to our Terms of Service and Privacy Policy
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
