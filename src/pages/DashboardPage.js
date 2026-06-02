import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { urlAPI, analyticsAPI } from '../services/api';
import toast from 'react-hot-toast';
import { FiLogOut, FiPlus, FiLink2, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';
import { FiHome, FiSettings } from 'react-icons/fi';
import QRCode from 'qrcode.react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  StatsCard,
  LinkCard,
  AnimatedButton,
  Modal,
  GradientText,
} from '../components/Common';
import styles from './DashboardPage.module.css';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [urls, setUrls] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [selectedQRUrl, setSelectedQRUrl] = useState(null);
  const [formData, setFormData] = useState({
    originalUrl: '',
    customAlias: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const urlsResponse = await urlAPI.getMyURLs();
      const analyticsResponse = await analyticsAPI.getOverallAnalytics();
      setUrls(urlsResponse.urls || []);
      setAnalytics(analyticsResponse.overview || {});
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateURL = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleCreateURL = async (e) => {
    e.preventDefault();

    if (!formData.originalUrl) {
      toast.error('Please enter a URL');
      return;
    }

    if (!validateURL(formData.originalUrl)) {
      toast.error('Please enter a valid URL');
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await urlAPI.shortenURL(
        formData.originalUrl,
        formData.customAlias || undefined
      );

      toast.success('✨ Short URL created successfully!', {
        icon: '✨',
        style: {
          background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
          color: '#fff',
          border: '1px solid rgba(124, 58, 237, 0.3)',
        },
      });

      setFormData({ originalUrl: '', customAlias: '' });
      setShowCreateModal(false);
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create short URL');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this URL?')) {
      try {
        await urlAPI.deleteURL(id);
        toast.success('URL deleted successfully');
        fetchData();
      } catch (error) {
        toast.error('Failed to delete URL');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    toast.success('See you later! 👋');
  };

  const handleShowQR = (url) => {
    setSelectedQRUrl(url);
    setShowQRModal(true);
  };

  if (loading) {
    return (
      <div className="flex-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-4xl"
        >
          ✨
        </motion.div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <div className="container flex-between py-4">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="p-2 rounded-lg bg-gradient-to-r from-purple to-cyan">
              <FiLink2 size={24} className="text-white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">LinkVault</h1>
          </motion.div>

          {/* User Info & Actions */}
          <div className="flex items-center gap-6">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-text-secondary font-medium hidden sm:inline"
            >
              Welcome, <span className="text-primary">{user?.username}</span>
            </motion.span>

            <AnimatedButton
              variant="ghost"
              size="sm"
              icon={FiLogOut}
              onClick={handleLogout}
            >
              Logout
            </AnimatedButton>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className={`${styles.content} container py-12`}>
        {/* Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-start justify-between gap-8"
        >
          <div className="flex-1">
            <h2 className="text-4xl font-bold mb-2 gradient-text">Your Dashboard</h2>
            <p className="text-text-secondary text-lg">
              Manage, track, and optimize all your shortened links in one place
            </p>
          </div>

          <AnimatedButton
            variant="primary"
            size="lg"
            icon={FiPlus}
            onClick={() => setShowCreateModal(true)}
          >
            Create Link
          </AnimatedButton>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-3 mb-12">
          <StatsCard
            icon={FiLink2}
            label="Total Links"
            value={analytics?.totalUrls || 0}
            gradient="primary"
            change={analytics?.totalUrls > 0 ? 12 : null}
          />
          <StatsCard
            icon={() => <span className="text-2xl">👆</span>}
            label="Total Clicks"
            value={analytics?.totalClicks || 0}
            gradient="secondary"
            change={analytics?.totalClicks > 0 ? 28 : null}
          />
          <StatsCard
            icon={() => <span className="text-2xl">📈</span>}
            label="Active Links"
            value={urls.filter(u => !u.expiryDate || new Date(u.expiryDate) > new Date()).length}
            gradient="accent"
          />
        </div>

        {/* Links List Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="mb-6">
            <h3 className="text-2xl font-bold gradient-text mb-2">Your Short Links</h3>
            <p className="text-text-secondary">
              {urls.length} {urls.length === 1 ? 'link' : 'links'} created
            </p>
          </div>

          {urls.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass p-12 rounded-xl text-center"
            >
              <div className="text-5xl mb-4">🔗</div>
              <h3 className="text-xl font-bold mb-2 text-text-primary">No links yet</h3>
              <p className="text-text-secondary mb-6">
                Create your first shortened link to get started tracking clicks and analytics
              </p>
              <AnimatedButton
                variant="primary"
                onClick={() => setShowCreateModal(true)}
              >
                Create Your First Link
              </AnimatedButton>
            </motion.div>
          ) : (
            <motion.div layout className="space-y-4">
              <AnimatePresence>
                {urls.map((url, index) => (
                  <motion.div
                    key={url.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <LinkCard
                      shortCode={url.shortCode}
                      originalUrl={url.originalUrl}
                      clicks={url.clickCount}
                      createdAt={url.createdAt}
                      onAnalytics={() => navigate(`/analytics/${url.id}`)}
                      onDelete={() => handleDelete(url.id)}
                      onQR={() => handleShowQR(url)}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Create Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create Short Link"
        maxWidth="600px"
      >
        <form onSubmit={handleCreateURL} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Original URL *
            </label>
            <input
              type="url"
              name="originalUrl"
              placeholder="https://example.com/very/long/url"
              value={formData.originalUrl}
              onChange={handleFormChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-text-primary">
              Custom Alias (Optional)
            </label>
            <input
              type="text"
              name="customAlias"
              placeholder="my-awesome-link"
              value={formData.customAlias}
              onChange={handleFormChange}
              className="w-full px-4 py-3 rounded-lg bg-surface-lighter border border-border-accent focus:border-cyan focus:outline-none text-text-primary placeholder-text-muted transition-colors"
            />
            <p className="text-xs text-text-muted mt-1">
              Leave blank for auto-generated code
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <AnimatedButton
              variant="primary"
              type="submit"
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? 'Creating...' : 'Create Short Link'}
            </AnimatedButton>
            <AnimatedButton
              variant="outline"
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="flex-1"
            >
              Cancel
            </AnimatedButton>
          </div>
        </form>
      </Modal>

      {/* QR Code Modal */}
      {selectedQRUrl && (
        <Modal
          isOpen={showQRModal}
          onClose={() => setShowQRModal(false)}
          title="QR Code"
          maxWidth="400px"
        >
          <div className="flex flex-column items-center gap-4">
            <div className="bg-white p-4 rounded-lg">
              <QRCode
                value={selectedQRUrl.shortUrl}
                size={250}
                level="H"
                bgColor="#FFFFFF"
                fgColor="#000000"
              />
            </div>
            <div className="text-center">
              <p className="text-sm text-text-secondary mb-2">Short URL:</p>
              <code className="text-cyan font-mono text-sm break-all">
                {selectedQRUrl.shortUrl}
              </code>
            </div>
            <AnimatedButton
              variant="primary"
              onClick={() => {
                const qrCanvas = document.querySelector('canvas');
                const image = qrCanvas.toDataURL('image/png');
                const link = document.createElement('a');
                link.href = image;
                link.download = 'qr-code.png';
                link.click();
                toast.success('QR code downloaded!');
              }}
            >
              Download QR Code
            </AnimatedButton>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default DashboardPage;
