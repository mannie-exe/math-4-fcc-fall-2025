// src/utils/logger.ts
import pino from "pino"

const logger = pino({
    level: "trace",
    browser: {
        asObject: true,
        transmit: {
            level: "trace",
            send: (level, logEvent) => {
                const logObject = logEvent.messages[0]
                // Use a type assertion to bypass the overly strict console type
                ;(console as any)[level](logObject)
            },
        },
    },
})

export default logger
