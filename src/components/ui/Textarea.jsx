export default function Textarea({ 
  label, 
  error, 
  className = '', 
  name,
  onBlur,
  maxLength,
  id,
  ...props 
}) {
  const textareaId = id || name;
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={textareaId} className="block text-sm font-medium text-text-dark mb-2">
          {label}
          {maxLength && props.value && (
            <span className="ml-2 text-xs text-gray-500 font-normal">
              ({props.value.length}/{maxLength})
            </span>
          )}
        </label>
      )}
      <textarea
        id={textareaId}
        name={name}
        onBlur={onBlur}
        maxLength={maxLength}
        className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus-ring focus:border-primary-end transition-colors resize-none ${error ? 'border-status-error' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-status-error">{error}</p>
      )}
    </div>
  );
}

