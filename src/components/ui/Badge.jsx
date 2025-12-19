export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-gray-200 text-gray-800',
    success: 'bg-status-success/20 text-status-success',
    warning: 'bg-status-warning/20 text-status-warning',
    error: 'bg-status-error/20 text-status-error',
    primary: 'gradient-primary text-white',
    accent: 'gradient-accent text-white',
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}

