import { motion } from 'framer-motion';

export default function Card({ 
  children, 
  className = '', 
  hover = true, 
  gradientHeader = false,
  headerTitle = null,
  ...props 
}) {
  const baseClasses = 'glass rounded-xl shadow-lg overflow-hidden';
  const hoverClasses = hover ? 'hover:shadow-xl transition-shadow duration-300' : '';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`${baseClasses} ${hoverClasses} ${className}`}
      {...props}
    >
      {gradientHeader && headerTitle && (
        <div className="gradient-primary px-6 py-4">
          <h3 className="text-lg font-heading font-semibold text-white">{headerTitle}</h3>
        </div>
      )}
      <div className={gradientHeader ? 'p-6' : 'p-6'}>
        {children}
      </div>
    </motion.div>
  );
}
