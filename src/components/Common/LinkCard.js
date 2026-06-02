import { motion } from 'framer-motion';
import { useState } from 'react';
import { FiCopy, FiTrash2, FiBarChart2, FiLink2, FiDownload } from 'react-icons/fi';
import toast from 'react-hot-toast';

export default function LinkCard({
  shortCode,
  originalUrl,
  clicks,
  onAnalytics,
  onDelete,
  onEdit,
  createdAt,
}) {
  const [copied, setCopied] = useState(false);
  const shortUrl = `${window.location.origin}/${shortCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    toast.success('Link copied to clipboard!', {
      icon: '✓',
      style: {
        background: 'linear-gradient(135deg, #10B981 0%, #6EE7B7 100%)',
        color: '#fff',
        border: '1px solid rgba(16, 185, 129, 0.3)',
      },
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const truncateUrl = (url) => {
    return url.length > 50 ? url.substring(0, 47) + '...' : url;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      className="glass p-6 rounded-xl group border border-border-accent hover:border-cyan transition-all duration-300"
    >
      <div className="flex flex-col gap-4">
        {/* Header: Short Code and URL */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Original URL */}
            <p className="text-xs text-text-muted mb-2 font-medium">Original URL</p>
            <a
              href={originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text-secondary hover:text-cyan transition-colors truncate flex items-center gap-2"
              title={originalUrl}
            >
              <FiLink2 size={14} />
              {truncateUrl(originalUrl)}
            </a>
          </div>
        </div>

        {/* Short Code Display */}
        <div className="flex items-center gap-3 bg-surface-lighter bg-opacity-30 px-4 py-3 rounded-lg">
          <div className="flex-1">
            <p className="text-xs text-text-muted mb-1">Short Link</p>
            <code className="text-sm font-mono text-cyan font-bold">{shortUrl}</code>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className="p-2 rounded-lg bg-primary bg-opacity-20 hover:bg-opacity-30 text-primary transition-colors"
            title="Copy short link"
          >
            <FiCopy size={18} />
          </motion.button>
        </div>

        {/* Stats Row */}
        <div className="flex items-center justify-between pt-2 border-t border-border-accent">
          <div>
            <p className="text-xs text-text-muted mb-1">Total Clicks</p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl font-bold gradient-cyan"
            >
              {clicks || 0}
            </motion.p>
          </div>

          {/* Created Date */}
          <div className="text-right">
            <p className="text-xs text-text-muted mb-1">Created</p>
            <p className="text-sm text-text-secondary">
              {createdAt ? new Date(createdAt).toLocaleDateString() : 'N/A'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onAnalytics}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-purple to-cyan text-white font-medium text-sm transition-all duration-300 hover:shadow-purple"
          >
            <FiBarChart2 size={16} />
            Analytics
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDelete}
            className="p-2 rounded-lg bg-error bg-opacity-10 hover:bg-opacity-20 text-error transition-colors"
            title="Delete link"
          >
            <FiTrash2 size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
