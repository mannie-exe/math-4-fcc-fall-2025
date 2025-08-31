// src/utils/logger.ts
import pino from 'pino';

const logger = pino({
  level: 'trace',
  browser: {
    asObject: true,
    transmit: {
      level: 'trace',
      send: (level, logEvent) => {
        const logObject = logEvent.messages[0];
        // Pino's browser API expects the message to be the 'msg' property
        // and other data to be properties on the same object.
        // We will use console[level] for output.
        console[level](logObject);
      },
    },
  },
});

export default logger;