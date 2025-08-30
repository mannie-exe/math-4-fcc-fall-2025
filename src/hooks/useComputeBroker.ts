// src/hooks/useComputeBroker.ts

import { useState, useEffect, useRef } from 'react';
import type { BrokerToUiMessage, ComputeRequest, RequestId, ResultAtom, UiToBrokerMessage, WorkerStatus } from '../types/compute';

// The `?worker` import is a Vite-specific feature.
import BrokerWorker from '../workers/broker.worker.ts?worker';

type PromiseResolver = (value: ResultAtom[]) => void;
type PromiseRejecter = (reason?: any) => void;

export function useComputeBroker() {
    const workerRef = useRef<Worker | null>(null);
    const [status, setStatus] = useState<WorkerStatus>({ state: 'INITIALIZING', message: 'Starting compute service...' });
    const pendingRequestsRef = useRef<Map<RequestId, { resolve: PromiseResolver; reject: PromiseRejecter }>>(new Map());

    useEffect(() => {
        // Initialize the Broker Worker
        const broker = new BrokerWorker();
        workerRef.current = broker;

        // Handle messages from the Broker
        broker.onmessage = (event: MessageEvent<BrokerToUiMessage>) => {
            const message = event.data;
            if (message.type === 'STATUS') {
                setStatus(message.status);
            } else if (message.type === 'RESPONSE') {
                const { id, status: responseStatus, results } = message.response;
                const pending = pendingRequestsRef.current.get(id);
                if (pending) {
                    if (responseStatus === 'SUCCESS') {
                        pending.resolve(results);
                    } else {
                        // The 'results' array contains the error traceback
                        pending.reject(results);
                    }
                    pendingRequestsRef.current.delete(id);
                }
            }
        };

        // Cleanup on unmount
        return () => {
            broker.terminate();
            workerRef.current = null;
        };
    }, []);

    const execute = (code: string): Promise<ResultAtom[]> => {
        return new Promise((resolve, reject) => {
            if (!workerRef.current) {
                return reject(new Error("Broker worker is not initialized."));
            }

            const id = crypto.randomUUID();
            pendingRequestsRef.current.set(id, { resolve, reject });

            const request: ComputeRequest = {
                id,
                type: 'EXECUTE_PYTHON',
                payload: { code },
            };
            
            const message: UiToBrokerMessage = {
                type: 'EXECUTE',
                request
            };

            workerRef.current.postMessage(message);
        });
    };

    return { status, execute };
}