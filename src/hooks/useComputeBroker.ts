// src/hooks/useComputeBroker.ts

import { useState, useEffect, useRef } from 'react';
import type { BrokerToUiMessage, ComputeRequest, ComputeResponse, RequestId, ResultAtom, UiToBrokerMessage, WorkerStatus } from '../types/compute';
import logger from '../utils/logger';

import BrokerWorker from '../workers/broker.worker.ts?worker';

type PromiseResolver = (value: ResultAtom[]) => void;
type PromiseRejecter = (reason?: any) => void;

let broker: Worker | null = null;
let computePort: MessagePort | null = null;
const pendingRequests = new Map<RequestId, { resolve: PromiseResolver; reject: PromiseRejecter }>();
let componentStatusUpdater: ((status: WorkerStatus) => void) | null = null;
let isInitialized = false;

function initializeWorkers() {
    if (isInitialized) return;
    isInitialized = true;

    logger.info('useComputeBroker: Initializing workers for the first time...');
    broker = new BrokerWorker();
    
    const computeWorker = new SharedWorker(new URL('../workers/compute.shared.worker.ts', import.meta.url), { type: 'module' });
    computePort = computeWorker.port;

    broker.onmessage = (event: MessageEvent<{ type: 'PROCESS_REQUEST', request: ComputeRequest }>) => {
        const { request } = event.data;
        logger.trace({ requestId: request.id, action: 'BROKER_TO_HOOK' }, 'Hook received request from broker to process.');
        if (computePort) {
            logger.trace({ requestId: request.id, action: 'HOOK_TO_COMPUTER' }, 'Hook sending request to compute worker.');
            computePort.postMessage(request);
        }
    };

    computePort.onmessage = (event: MessageEvent<any>) => {
        const message = event.data;

        if (message.type === 'STATUS') {
            logger.debug({ status: message.status }, 'Hook received status update from compute worker.');
            if (componentStatusUpdater) {
                componentStatusUpdater(message.status);
            }
        } else {
            const response = message as ComputeResponse;
            logger.trace({ responseId: response.id, action: 'COMPUTER_TO_HOOK' }, 'Hook received response from compute worker.');
            const pending = pendingRequests.get(response.id);
            if (pending) {
                if (response.status === 'SUCCESS') {
                    pending.resolve(response.results);
                } else {
                    pending.reject(response.results);
                }
                pendingRequests.delete(response.id);
            }
            logger.trace({ responseId: response.id, action: 'HOOK_TO_BROKER' }, 'Hook notifying broker that processing is complete.');
            broker?.postMessage({ type: 'MARK_COMPLETE' });
        }
    };

    computePort.start();
    logger.info('useComputeBroker: Worker initialization complete.');
}

export function useComputeBroker() {
    const [status, setStatus] = useState<WorkerStatus>({ state: 'INITIALIZING', message: 'Starting compute service...' });
    
    if (!isInitialized) {
        initializeWorkers();
    }

    useEffect(() => {
        componentStatusUpdater = setStatus;
        return () => {
            componentStatusUpdater = null;
        };
    }, []);

    const execute = (code: string): Promise<ResultAtom[]> => {
        return new Promise((resolve, reject) => {
            if (!broker) {
                const err = new Error("Broker worker is not initialized.");
                logger.error({ err }, 'Execute called before broker was ready.');
                return reject(err);
            }

            const id = crypto.randomUUID();
            pendingRequests.set(id, { resolve, reject });

            const request: ComputeRequest = { id, type: 'EXECUTE_PYTHON', payload: { code } };
            const message: UiToBrokerMessage = { type: 'EXECUTE', request };

            logger.trace({ requestId: id, action: 'HOOK_TO_BROKER' }, 'Hook sending execution request to broker.');
            broker.postMessage(message);
        });
    };

    return { status, execute };
}
