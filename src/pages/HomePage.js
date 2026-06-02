import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiLink2,
  FiBarChart2,
  FiShield,
  FiArrowRight,
  FiZap,
  FiUser,
} from 'react-icons/fi';
import { motion } from 'framer-motion';
import { AnimatedButton, GradientText } from '../components/Common';
import styles from './HomePage.module.css';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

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
      {/* Navigation */}
      <nav className={styles.navbar}>
        <div className="container flex-between py-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple to-cyan">
              <FiLink2 size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">LinkVault</h1>
          </motion.div>

          <div className="flex items-center gap-3">
            {user ? (
              <AnimatedButton
                variant="primary"
                onClick={() => navigate('/dashboard')}
              >
                Dashboard
              </AnimatedButton>
            ) : (
              <>
                <AnimatedButton
                  variant="ghost"
                  onClick={() => navigate('/login')}
                >
                  Login
                </AnimatedButton>
                <AnimatedButton
                  variant="primary"
                  onClick={() => navigate('/signup')}
                >
                  Sign Up
                </AnimatedButton>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-2 gap-12 items-center min-h-[600px] py-24"
          >
            {/* Left Content */}
            <div className="flex flex-column gap-6">
              <motion.div variants={itemVariants}>
                <span className="inline-block px-3 py-1 bg-purple bg-opacity-10 border border-border-accent rounded-full text-purple text-sm font-semibold mb-4">
                  ✨ Modern Link Shortening
                </span>
                <h1 className="text-5xl font-bold leading-tight mb-4">
                  Shorten Links,<br />
                  <GradientText variant="cyan">Track Success</GradientText>
                </h1>
                <p className="text-text-secondary text-lg mb-8 max-w-md">
                  Create memorable short links in seconds. Track every click with powerful analytics
                  and unlock insights about your audience.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="flex gap-4">
                <AnimatedButton
                  variant="primary"
                  size="lg"
                  onClick={() => navigate(user ? '/dashboard' : '/signup')}
                  icon={FiArrowRight}
                >
                  Get Started Free
                </AnimatedButton>
                <AnimatedButton
                  variant="outline"
                  size="lg"
                  onClick={() =>
                    document
                      .querySelector('.features')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Learn More
                </AnimatedButton>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={itemVariants}
                className="flex gap-8 pt-8"
              >
                <div>
                  <p className="text-2xl font-bold gradient-text">10K+</p>
                  <p className="text-text-muted text-sm">Active Users</p>
                </div>
                <div>
                  <p className="text-2xl font-bold gradient-cyan">100K+</p>
                  <p className="text-text-muted text-sm">Links Created</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-success-light">99.9%</p>
                  <p className="text-text-muted text-sm">Uptime</p>
                </div>
              </motion.div>
            </div>

            {/* Right Illustration */}
            <motion.div
              variants={itemVariants}
              className="relative h-full"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple to-cyan opacity-10 rounded-3xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute top-10 right-10 w-40 h-40 bg-purple rounded-full opacity-20 blur-3xl"
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <motion.div
                className="absolute bottom-10 left-10 w-40 h-40 bg-cyan rounded-full opacity-20 blur-3xl"
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
              />

              <motion.div
                className="relative z-10 glass p-8 rounded-2xl h-full flex flex-column justify-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="text-center">
                  <div className="text-5xl mb-4">🔗</div>
                  <p className="text-text-secondary mb-4">Transform long URLs</p>
                  <motion.div
                    className="bg-surface-lighter rounded-lg p-4 mb-4"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <code className="text-cyan text-sm font-mono">
                      linkvault.io/abc123
                    </code>
                  </motion.div>
                  <p className="text-success-light font-semibold">
                    Ready to use! 🎉
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`${styles.features} features`}>
        <div className="container py-24">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div
              variants={itemVariants}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold gradient-text mb-4">
                Why Choose LinkVault?
              </h2>
              <p className="text-text-secondary text-lg max-w-md mx-auto">
                Everything you need to shorten, share, and track your links
              </p>
            </motion.div>

            <div className="grid grid-3 gap-6">
              {[
                {
                  icon: FiZap,
                  title: 'Lightning Fast',
                  description: 'Create short links in milliseconds with our optimized infrastructure',
                  color: 'purple',
                },
                {
                  icon: FiBarChart2,
                  title: 'Deep Analytics',
                  description: 'Track clicks, traffic sources, devices, and geographic data in real-time',
                  color: 'cyan',
                },
                {
                  icon: FiShield,
                  title: 'Secure & Reliable',
                  description: 'Enterprise-grade security with 99.9% uptime SLA guarantee',
                  color: 'success',
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  className="glass p-8 rounded-2xl group cursor-pointer"
                >
                  <motion.div
                    className="text-3xl mb-4 p-3 rounded-lg w-fit bg-gradient-to-r from-purple to-cyan"
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    transition={{ type: 'spring' }}
                  >
                    <feature.icon className="text-white" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-text-secondary">
                    {feature.description}
                  </p>

                  <motion.div
                    initial={{ x: -10 }}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 mt-4 text-primary group-hover:text-cyan transition-colors"
                  >
                    <span>Learn more</span>
                    <FiArrowRight size={16} />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      {!user && (
        <section className={styles.cta}>
          <div className="container">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="text-center py-24"
            >
              <motion.h2
                variants={itemVariants}
                className="text-4xl font-bold gradient-text mb-4"
              >
                Ready to get started?
              </motion.h2>
              <motion.p
                variants={itemVariants}
                className="text-text-secondary text-lg mb-8 max-w-md mx-auto"
              >
                Join thousands of users shortening links and growing their audience
              </motion.p>

              <motion.div
                variants={itemVariants}
                className="flex gap-4 justify-center flex-wrap"
              >
                <AnimatedButton
                  variant="primary"
                  size="lg"
                  onClick={() => navigate('/signup')}
                  icon={FiUser}
                >
                  Create Free Account
                </AnimatedButton>
                <AnimatedButton
                  variant="outline"
                  size="lg"
                  onClick={() => navigate('/login')}
                >
                  Sign In
                </AnimatedButton>
              </motion.div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className={styles.footer}>
        <div className="container border-t border-border-accent pt-8 pb-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-column gap-4 text-center text-text-muted text-sm"
          >
            <p>© 2026 LinkVault. All rights reserved.</p>
            <p>
              Built with passion for the community by{' '}
              <a
                href="https://katomaran.com"
                className="text-primary hover:text-cyan transition-colors"
              >
                Katomaran
              </a>
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
