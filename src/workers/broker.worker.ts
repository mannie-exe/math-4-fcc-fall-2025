/// <reference lib="webworker" />

import type { UiToBrokerMessage, ComputeRequest } from '../types/compute';

const requestQueue: ComputeRequest[] = [];
let isBusy = false;

/**
 * Process the next item in the queue if we are not busy.
 */
function processQueue() {
    if (isBusy || requestQueue.length === 0) {
        return;
    }
    isBusy = true;
    const nextRequest = requestQueue.shift();
    // Send the request back to the main thread for actual execution
    self.postMessage({ type: 'PROCESS_REQUEST', request: nextRequest });
}

self.onmessage = (event: MessageEvent<UiToBrokerMessage>) => {
    const message = event.data;
    if (message.type === 'EXECUTE') {
        requestQueue.push(message.request);
        processQueue();
    } else if (message.type === 'MARK_COMPLETE') {
        isBusy = false;
        processQueue();
    }
};
