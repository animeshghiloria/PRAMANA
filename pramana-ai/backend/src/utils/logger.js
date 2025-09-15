/**
 * Logger utility
 * Provides consistent logging throughout the application
 */

/**
 * Log levels
 */
const LOG_LEVELS = {
  ERROR: 'ERROR',
  WARN: 'WARN',
  INFO: 'INFO',
  DEBUG: 'DEBUG'
};

/**
 * Current log level (can be set via environment variable)
 */
const currentLogLevel = process.env.LOG_LEVEL || LOG_LEVELS.INFO;

/**
 * Log a message with timestamp and level
 * @param {string} level - Log level
 * @param {string} message - Log message
 * @param {Object} [data] - Optional data to log
 */
function log(level, message, data) {
  // Only log if the current level is sufficient
  const levels = Object.values(LOG_LEVELS);
  const currentLevelIndex = levels.indexOf(currentLogLevel);
  const messageLevelIndex = levels.indexOf(level);
  
  if (messageLevelIndex <= currentLevelIndex) {
    const timestamp = new Date().toISOString();
    const logData = {
      timestamp,
      level,
      message,
      ...(data ? { data } : {})
    };
    
    // In production, you might want to use a proper logging service
    console.log(JSON.stringify(logData));
  }
}

/**
 * Log an error message
 * @param {string} message - Error message
 * @param {Error|Object} [error] - Error object or data
 */
exports.error = (message, error) => {
  log(LOG_LEVELS.ERROR, message, error);
};

/**
 * Log a warning message
 * @param {string} message - Warning message
 * @param {Object} [data] - Optional data
 */
exports.warn = (message, data) => {
  log(LOG_LEVELS.WARN, message, data);
};

/**
 * Log an info message
 * @param {string} message - Info message
 * @param {Object} [data] - Optional data
 */
exports.info = (message, data) => {
  log(LOG_LEVELS.INFO, message, data);
};

/**
 * Log a debug message
 * @param {string} message - Debug message
 * @param {Object} [data] - Optional data
 */
exports.debug = (message, data) => {
  log(LOG_LEVELS.DEBUG, message, data);
};