import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiMail, FiLock, FiUser, FiCheck, FiX } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { AnimatedButton, GradientText } from '../components/Common';
import styles from './AuthPages.module.css';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'password') {
      let strength = 0;
      if (value.length >= 6) strength += 25;
      if (value.length >= 10) strength += 25;
      if (/[A-Z]/.test(value)) strength += 25;
      if (/[0-9!@#$%^&*]/.test(value)) strength += 25;
      setPasswordStrength(strength);
    }
  };

  const validateForm = () => {
    if (!formData.username) {
      toast.error('Username is required');
      return false;
    }
    if (formData.username.length < 3) {
      toast.error('Username must be at least 3 characters');
      return false;
    }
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
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      await signup(formData.username, formData.email, formData.password);
      toast.success('🎉 Account created successfully!', {
        style: {
          background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
          color: '#fff',
          border: '1px solid rgba(124, 58, 237, 0.3)',
        },
      });
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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

  const passwordStrengthColor = passwordStrength < 30 ? '#EF4444' : passwordStrength < 60 ? '#F59E0B' : passwordStrength < 90 ? '#10B981' : '#00FF00';

  return (
    <div className={styles.container}>
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-cyan rounded-full opacity-10 blur-3xl"
        animate={{ y: [0, -30, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple rounded-full opacity-10 blur-3xl"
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
            <div className="text-4xl mb-4">✨</div>
            <h1 className="text-3xl font-bold gradient-text mb-2">Create Account</h1>
            <p className="text-text-secondary">
              Join <span className="text-cyan font-semibold">LinkVault</span> and start shortening
            </p>
          </motion.div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Input */}
            <motion.div variants={itemVariants}>
              <label htmlFor="username" className="block text-sm font-semibold mb-2 text-text-primary">
                Username
              </label>
              <motion.div
                animate={focusedField === 'username' ? { scale: 1.02 } : { scale: 1 }}
                className="relative"
              >
                <FiUser className="absolute left-3 top-3.5 text-text-muted" size={18} />
                <input
                  id="username"
                  type="text"
                  name="username"
                  placeholder="Choose your username"
                  value={formData.username}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-all duration-300"
                />
              </motion.div>
              <p className="text-xs text-text-muted mt-1">
                {formData.username.length === 0 ? 'At least 3 characters' : formData.username.length >= 3 ? '✓ Good!' : `${3 - formData.username.length} more`}
              </p>
            </motion.div>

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
                  placeholder="At least 6 characters"
                  value={formData.password}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-all duration-300"
                />
              </motion.div>

              {/* Password Strength Indicator */}
              {formData.password && (
                <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4].map(i => (
                      <motion.div
                        key={i}
                        className="flex-1 h-1 rounded-full"
                        style={{
                          background: i * 25 <= passwordStrength ? passwordStrengthColor : '#333',
                          transition: 'all 0.3s',
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-text-muted">
                    {passwordStrength < 30 && '🔴 Weak'}
                    {passwordStrength >= 30 && passwordStrength < 60 && '🟡 Fair'}
                    {passwordStrength >= 60 && passwordStrength < 90 && '🟢 Good'}
                    {passwordStrength >= 90 && '💪 Strong'}
                  </p>
                </motion.div>
              )}
            </motion.div>

            {/* Confirm Password Input */}
            <motion.div variants={itemVariants}>
              <label htmlFor="confirmPassword" className="block text-sm font-semibold mb-2 text-text-primary">
                Confirm Password
              </label>
              <motion.div
                animate={focusedField === 'confirmPassword' ? { scale: 1.02 } : { scale: 1 }}
                className="relative"
              >
                <FiLock className="absolute left-3 top-3.5 text-text-muted" size={18} />
                <input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('confirmPassword')}
                  onBlur={() => setFocusedField(null)}
                  disabled={loading}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-all duration-300"
                />
                {formData.confirmPassword && (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    className="absolute right-3 top-3.5"
                  >
                    {formData.password === formData.confirmPassword ? (
                      <FiCheck className="text-success" size={18} />
                    ) : (
                      <FiX className="text-error" size={18} />
                    )}
                  </motion.div>
                )}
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
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </AnimatedButton>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border-accent" />
            <span className="text-text-muted text-sm">Already registered?</span>
            <div className="flex-1 h-px bg-border-accent" />
          </motion.div>

          {/* Login Link */}
          <motion.div variants={itemVariants} className="text-center">
            <p className="text-text-secondary">
              Have an account?{' '}
              <Link
                to="/login"
                className="text-primary hover:text-cyan font-semibold transition-colors"
              >
                Login Here
              </Link>
            </p>
          </motion.div>

          {/* Footer Note */}
          <motion.div variants={itemVariants} className="mt-6 pt-6 border-t border-border-accent">
            <p className="text-xs text-text-muted text-center">
              By signing up, you agree to our Terms of Service and Privacy Policy
            </p>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignupPage;
