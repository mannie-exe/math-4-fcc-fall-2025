// src/hooks/useComputeBroker.ts

import { useState, useEffect, useRef } from 'react';
import type { ComputeRequest, ComputeResponse, RequestId, ResultAtom, UiToBrokerMessage, WorkerStatus } from '../types/compute';

import BrokerWorker from '../workers/broker.worker.ts?worker';
// We will instantiate the SharedWorker directly using the URL constructor
// import ComputeWorker from '../workers/compute.shared.worker.ts?sharedworker';

type PromiseResolver = (value: ResultAtom[]) => void;
type PromiseRejecter = (reason?: any) => void;

export function useComputeBroker() {
    const brokerRef = useRef<Worker | null>(null);
    const computePortRef = useRef<MessagePort | null>(null);
    const [status, setStatus] = useState<WorkerStatus>({ state: 'INITIALIZING', message: 'Starting compute service...' });
    const pendingRequestsRef = useRef<Map<RequestId, { resolve: PromiseResolver; reject: PromiseRejecter }>>(new Map());

    useEffect(() => {
        const broker = new BrokerWorker();
        brokerRef.current = broker;

        // Use the recommended URL constructor for robust worker creation
        const computeWorker = new SharedWorker(new URL('../workers/compute.shared.worker.ts', import.meta.url), { type: 'module' });
        const computePort = computeWorker.port;
        computePortRef.current = computePort;

        // Handle messages from the Broker (queue manager)
        broker.onmessage = (event: MessageEvent<{ type: 'PROCESS_REQUEST', request: ComputeRequest }>) => {
            const { request } = event.data;
            if (computePortRef.current) {
                computePortRef.current.postMessage(request);
            }
        };

        // Handle messages from the Compute Worker (executor)
        computePort.onmessage = (event: MessageEvent<any>) => {
            const message = event.data;

            if (message.type === 'STATUS') {
                setStatus(message.status);
            } else {
                const response = message as ComputeResponse;
                const pending = pendingRequestsRef.current.get(response.id);
                if (pending) {
                    if (response.status === 'SUCCESS') {
                        pending.resolve(response.results);
                    } else {
                        pending.reject(response.results);
                    }
                    pendingRequestsRef.current.delete(response.id);
                }
                // Tell the broker this task is done so it can send the next one
                brokerRef.current?.postMessage({ type: 'MARK_COMPLETE' });
            }
        };

        computePort.start();

        return () => {
            broker.terminate();
            // Note: We don't terminate the SharedWorker, as it's shared across tabs.
            // The browser will garbage collect it when all tabs are closed.
        };
    }, []);

    const execute = (code: string): Promise<ResultAtom[]> => {
        return new Promise((resolve, reject) => {
            if (!brokerRef.current) {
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

            brokerRef.current.postMessage(message);
        });
    };

    return { status, execute };
}
