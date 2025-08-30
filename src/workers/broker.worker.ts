// src/workers/broker.worker.ts

import type { ComputeRequest, ComputeResponse, UiToBrokerMessage, WorkerStatus } from '../types/compute';

// --- State Management ---
const requestQueue: ComputeRequest[] = [];
let isComputerBusy = true; // Assume busy until we get a 'READY' signal

// --- Shared Worker Connection ---
// The `?sharedworker` import is a Vite-specific feature.
import SharedWorker from './compute.shared.worker.ts?sharedworker';
const computeWorker = new SharedWorker();
const computePort = computeWorker.port;

// Listen for status updates and results from the Compute Worker
computePort.onmessage = (event: MessageEvent<any>) => {
    const message = event.data;

    if (message.type === 'STATUS') {
        const status = message.status as WorkerStatus;
        isComputerBusy = status.state !== 'READY';
        // Forward status updates to the UI
        self.postMessage({ type: 'STATUS', status });
        // If the computer is now ready, process the next item in the queue
        if (!isComputerBusy) {
            processQueue();
        }
    } else {
        // This is a ComputeResponse
        const response = message as ComputeResponse;
        // Forward the response to the UI
        self.postMessage({ type: 'RESPONSE', response });
        // The computer is no longer busy with this task
        isComputerBusy = false;
        // Process the next item
        processQueue();
    }
};

// --- UI Communication and Queue Management ---

/**
 * Pulls the next request from the queue and sends it to the Compute Worker.
 */
function processQueue() {
    if (isComputerBusy || requestQueue.length === 0) {
        return;
    }
    isComputerBusy = true;
    const nextRequest = requestQueue.shift();
    if (nextRequest) {
        computePort.postMessage(nextRequest);
    }
}

/**
 * Handles messages coming from the main UI thread.
 */
self.onmessage = (event: MessageEvent<UiToBrokerMessage>) => {
    const message = event.data;
    if (message.type === 'EXECUTE') {
        requestQueue.push(message.request);
        processQueue();
    }
};