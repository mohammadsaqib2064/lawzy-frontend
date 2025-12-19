import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function PasswordInput({ 
  label, 
  error, 
  className = '', 
  value,
  onChange,
  onBlur,
  placeholder,
  required,
  name,
  maxLength,
  id,
  ...props 
}) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || name;
  
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={inputId} className="block text-sm font-medium text-text-dark mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          type={showPassword ? 'text' : 'password'}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          required={required}
          maxLength={maxLength}
          className={`w-full px-4 py-2 pr-12 border border-gray-300 rounded-lg focus-ring focus:border-primary-end transition-colors ${error ? 'border-status-error' : ''} ${className}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors z-10"
          tabIndex={0}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      </div>
      {error && (
        <p className="mt-1 text-sm text-status-error">{error}</p>
      )}
    </div>
  );
}

