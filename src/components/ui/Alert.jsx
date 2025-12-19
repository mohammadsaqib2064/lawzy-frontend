import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Alert({ 
  children, 
  variant = 'info', 
  onClose, 
  className = '' 
}) {
  const variants = {
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    success: 'bg-status-success/10 border-status-success/30 text-status-success',
    warning: 'bg-status-warning/10 border-status-warning/30 text-status-warning',
    error: 'bg-status-error/10 border-status-error/30 text-status-error',
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className={`flex items-center justify-between p-4 rounded-lg border ${variants[variant]} ${className}`}
    >
      <div className="flex-1">{children}</div>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-4 text-current opacity-70 hover:opacity-100 transition-opacity"
        >
          <X size={18} />
        </button>
      )}
    </motion.div>
  );
}

