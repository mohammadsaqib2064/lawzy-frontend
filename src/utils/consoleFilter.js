// Suppress Firebase COOP warning that doesn't affect functionality
export const suppressBrowserWarnings = () => {
  // Store original console methods
  const originalWarn = console.warn;
  const originalError = console.error;

  // Filter function to check if message should be suppressed
  const shouldSuppress = (message) => {
    if (typeof message !== 'string') return false;
    
    // Suppress COOP warning from Firebase
    return message.includes('Cross-Origin-Opener-Policy policy would block the window.closed call');
  };

  // Override console.warn
  console.warn = (...args) => {
    const message = args[0];
    if (!shouldSuppress(message)) {
      originalWarn.apply(console, args);
    }
  };

  // Override console.error
  console.error = (...args) => {
    const message = args[0];
    if (!shouldSuppress(message)) {
      originalError.apply(console, args);
    }
  };
};

