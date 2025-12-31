// Suppress Firebase COOP warning that doesn't affect functionality
export const suppressBrowserWarnings = () => {
  // Store original console methods
  const originalWarn = console.warn;
  const originalError = console.error;
  const originalLog = console.log;

  // Filter function to check if message should be suppressed
  const shouldSuppress = (...args) => {
    // Check all arguments, not just the first one
    const message = args.map(arg => {
      if (typeof arg === 'string') return arg;
      if (typeof arg === 'object' && arg !== null) {
        try {
          return JSON.stringify(arg);
        } catch {
          return String(arg);
        }
      }
      return String(arg);
    }).join(' ');
    
    // Also check stack trace if available
    const stackTrace = new Error().stack || '';
    const fullMessage = message + ' ' + stackTrace;
    
    // Suppress COOP warning from Firebase (multiple variations)
    const suppressedPatterns = [
      'Cross-Origin-Opener-Policy policy would block',
      'Cross-Origin-Opener-Policy would block',
      'window.closed call',
      'COOP policy would block',
      'Tracking Prevention blocked access to storage',
      'firebase-vendor', // Firebase vendor file warnings
      'pollUserCancellation' // Firebase popup detection
    ];
    
    return suppressedPatterns.some(pattern => 
      fullMessage.includes(pattern)
    );
  };

  // Override console.warn
  console.warn = (...args) => {
    if (!shouldSuppress(...args)) {
      originalWarn.apply(console, args);
    }
  };

  // Override console.error
  console.error = (...args) => {
    if (!shouldSuppress(...args)) {
      originalError.apply(console, args);
    }
  };

  // Override console.log (sometimes warnings come through log)
  console.log = (...args) => {
    if (!shouldSuppress(...args)) {
      originalLog.apply(console, args);
    }
  };

  // Suppress errors from browser's error event (for Firebase vendor files)
  window.addEventListener('error', (event) => {
    const message = event.message || String(event);
    if (shouldSuppress(message)) {
      event.preventDefault();
      event.stopPropagation();
      return false;
    }
  }, true);

  // Suppress unhandled promise rejections that might contain these warnings
  window.addEventListener('unhandledrejection', (event) => {
    const message = event.reason?.message || String(event.reason) || String(event);
    if (shouldSuppress(message)) {
      event.preventDefault();
      return false;
    }
  }, true);
};

