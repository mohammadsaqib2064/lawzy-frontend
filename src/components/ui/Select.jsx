export default function Select({ 
  label, 
  error, 
  className = '', 
  children,
  name,
  onBlur,
  id,
  ...props 
}) {
  const selectId = id || name;
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={selectId} className="block text-sm font-medium text-text-dark mb-2">
          {label}
        </label>
      )}
      <select
        id={selectId}
        name={name}
        onBlur={onBlur}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus-ring focus:border-primary-end transition-colors bg-white ${error ? 'border-status-error' : ''} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <p className="mt-1 text-sm text-status-error">{error}</p>
      )}
    </div>
  );
}

