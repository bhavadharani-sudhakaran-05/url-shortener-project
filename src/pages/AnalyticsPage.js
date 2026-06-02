import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { analyticsAPI, urlAPI } from '../services/api';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiCopy, FiExternalLink } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { StatsCard, GradientText } from '../components/Common';
import styles from './AnalyticsPage.module.css';

const AnalyticsPage = () => {
  const { urlId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [urlDetails, setUrlDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchData();
  }, [urlId]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const analyticsResponse = await analyticsAPI.getURLAnalytics(urlId);
      const urlDetailsResponse = await urlAPI.getURLDetails(urlId);

      setData(analyticsResponse.analytics);
      setUrlDetails(urlDetailsResponse.url);

      const dailyData = Object.entries(analyticsResponse.analytics.dailyStats || {}).map(
        ([date, clicks]) => ({
          date,
          clicks,
        })
      );
      setChartData(dailyData);
    } catch (error) {
      toast.error('Failed to load analytics');
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('✓ Link copied!', {
      style: {
        background: 'linear-gradient(135deg, #10B981 0%, #6EE7B7 100%)',
        color: '#fff',
        border: '1px solid rgba(16, 185, 129, 0.3)',
      },
    });
  };

  if (loading) {
    return (
      <div className="flex-center min-h-screen">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="text-4xl"
        >
          📊
        </motion.div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex-center min-h-screen">
        <p className="text-text-secondary">No data available</p>
      </div>
    );
  }

  const shortUrl = `${window.location.origin}/${data.customAlias || data.shortCode}`;
  const COLORS = ['#7C3AED', '#06B6D4', '#10B981', '#F59E0B', '#EF4444'];

  return (
    <div className={styles.container}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container py-6"
      >
        <button
          className="btn-outline btn-small mb-6"
          onClick={() => navigate('/dashboard')}
        >
          <FiArrowLeft /> Back to Dashboard
        </button>
      </motion.div>

      {/* URL Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="container mb-12"
      >
        <div className="glass p-8 rounded-2xl border border-border-accent">
          <div className="flex items-start justify-between gap-6 mb-4">
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-2">
                {data.customAlias || data.shortCode}
              </h1>
              <a
                href={data.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-cyan transition-colors flex items-center gap-2"
                title={data.originalUrl}
              >
                <span className="truncate">{data.originalUrl}</span>
                <FiExternalLink size={16} />
              </a>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleCopyToClipboard(shortUrl)}
              className="px-4 py-2 bg-gradient-to-r from-purple to-cyan text-white rounded-lg font-medium flex items-center gap-2"
            >
              <FiCopy size={16} />
              Copy
            </motion.button>
          </div>
          <code className="text-cyan text-sm font-mono">{shortUrl}</code>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="container mb-12">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
          className="grid grid-3 gap-6"
        >
          <StatsCard
            icon={() => <span className="text-2xl">👆</span>}
            label="Total Clicks"
            value={data.totalClicks || 0}
            gradient="primary"
          />
          <StatsCard
            icon={() => <span className="text-2xl">📅</span>}
            label="Created"
            value={new Date(data.createdAt).toLocaleDateString()}
            gradient="secondary"
          />
          <StatsCard
            icon={() => <span className="text-2xl">⏰</span>}
            label="Last Click"
            value={data.lastVisited ? new Date(data.lastVisited).toLocaleDateString() : 'Never'}
            gradient="accent"
          />
        </motion.div>
      </div>

      {/* Charts Section */}
      <div className="container mb-12">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold gradient-text mb-6"
        >
          Analytics Overview
        </motion.h2>

        <div className="grid grid-2 gap-6">
          {/* Bar Chart */}
          {chartData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass p-6 rounded-2xl border border-border-accent"
            >
              <h3 className="text-lg font-bold text-text-primary mb-4">📊 Daily Clicks</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(124, 58, 237, 0.2)" />
                  <XAxis dataKey="date" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip
                    contentStyle={{
                      background: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
                      border: '1px solid rgba(124, 58, 237, 0.3)',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'var(--text-primary)' }}
                  />
                  <Bar dataKey="clicks" fill="#7C3AED" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          )}

          {/* Recent Visits */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass p-6 rounded-2xl border border-border-accent"
          >
            <h3 className="text-lg font-bold text-text-primary mb-4">🌍 Recent Visits</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {data.recentVisits && data.recentVisits.length > 0 ? (
                data.recentVisits.slice(0, 10).map((visit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="p-3 bg-surface-lighter rounded-lg border border-border-accent"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-text-muted mb-1">
                          {new Date(visit.timestamp).toLocaleString()}
                        </p>
                        <p className="text-sm text-text-secondary truncate">
                          {visit.userAgent?.substring(0, 50) || 'Unknown'}
                        </p>
                      </div>
                      <span className="text-xs bg-purple bg-opacity-20 text-primary px-2 py-1 rounded whitespace-nowrap">
                        {visit.ipAddress || 'N/A'}
                      </span>
                    </div>
                  </motion.div>
                ))
              ) : (
                <p className="text-text-muted text-center py-8">No visit data available</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
