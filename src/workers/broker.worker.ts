/// <reference lib="webworker" />

import type { UiToBrokerMessage, ComputeRequest } from '../types/compute';
import pino from 'pino';

const logger = pino({ level: 'trace' });

const requestQueue: ComputeRequest[] = [];
let isBusy = false;

function processQueue() {
    if (isBusy || requestQueue.length === 0) {
        return;
    }
    isBusy = true;
    const nextRequest = requestQueue.shift();
    self.postMessage({ type: 'PROCESS_REQUEST', request: nextRequest });
}

self.onmessage = (event: MessageEvent<UiToBrokerMessage>) => {
    const message = event.data;
    logger.trace({ messageType: message.type }, 'Broker received message from main thread.');
    
    if (message.type === 'EXECUTE') {
        requestQueue.push(message.request);
        logger.debug({ requestId: message.request.id, queueSize: requestQueue.length }, 'Request added to queue.');
        processQueue();
    } else if (message.type === 'MARK_COMPLETE') {
        isBusy = false;
        logger.debug('Broker marked as not busy.');
        processQueue();
    }
};

logger.info('Broker worker initialized.');