export const suppressBrowserWarnings = () => {
  const originalWarn = console.warn;
  const originalError = console.error;
  const originalLog = console.log;
  const originalInfo = console.info;
  const originalDebug = console.debug;

  const shouldSuppress = (...args) => {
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

    const stackTrace = new Error().stack || '';
    const fullMessage = message + ' ' + stackTrace;

    const suppressedPatterns = [
      'Cross-Origin-Opener-Policy policy would block',
      'Cross-Origin-Opener-Policy would block',
      'window.closed call',
      'COOP policy would block',
      'Tracking Prevention blocked access to storage',
      'firebase-vendor',
      'pollUserCancellation',
      'Download the React DevTools',
      'react-devtools',
      'WindowMode',
      'detectAndStoreWindowModeAvailability',
      'injectApolloEverywhere',
    ];

    return suppressedPatterns.some(pattern =>
      fullMessage.includes(pattern)
    );
  };

  console.warn = (...args) => {
    if (!shouldSuppress(...args)) {
      originalWarn.apply(console, args);
    }
  };

  console.error = (...args) => {
    if (!shouldSuppress(...args)) {
      originalError.apply(console, args);
    }
  };

  console.log = (...args) => {
    if (!shouldSuppress(...args)) {
      originalLog.apply(console, args);
    }
  };

  console.info = (...args) => {
    if (!shouldSuppress(...args)) {
      originalInfo.apply(console, args);
    }
  };

  console.debug = (...args) => {
    if (!shouldSuppress(...args)) {
      originalDebug.apply(console, args);
    }
  };

  window.addEventListener('error', (event) => {
    const message = event.message || String(event);
    if (shouldSuppress(message)) {
      event.preventDefault();
      event.stopPropagation();
      return false;
    }
  }, true);

  window.addEventListener('unhandledrejection', (event) => {
    const message = event.reason?.message || String(event.reason) || String(event);
    if (shouldSuppress(message)) {
      event.preventDefault();
      return false;
    }
  }, true);
};

suppressBrowserWarnings();
