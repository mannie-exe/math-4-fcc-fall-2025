// src/hooks/useComputeBroker.ts

import { useState, useEffect } from "react"
import type {
    BrokerToUiMessage,
    ComputeRequest,
    RequestId,
    ResultAtom,
    UiToBrokerMessage,
    WorkerStatus,
} from "../types/compute"
import logger from "../utils/logger"

// --- Module-level singletons ---
let brokerPort: MessagePort | null = null
let isInitialized = false
const pendingRequests = new Map<
    RequestId,
    { resolve: (value: ResultAtom[]) => void; reject: (reason?: any) => void }
>()

// --- Listener Management ---
type StatusUpdater = (status: WorkerStatus) => void
const statusListeners = new Set<StatusUpdater>()
let lastKnownStatus: WorkerStatus = {
    state: "INITIALIZING",
    message: "Connecting to services...",
}

function broadcastStatus(status: WorkerStatus) {
    lastKnownStatus = status
    for (const listener of statusListeners) {
        listener(status)
    }
}

async function initializeWorkers() {
    if (isInitialized) return
    isInitialized = true

    logger.info("useComputeBroker: Dynamically importing and initializing workers...")

    // 1. Dynamically import the worker modules as SharedWorkers
    const { default: BrokerSharedWorker } = await import(
        "../workers/broker.shared.worker.ts?sharedworker"
    )
    const { default: ComputeSharedWorker } = await import(
        "../workers/compute.shared.worker.ts?sharedworker"
    )

    // 2. Create both shared workers
    const brokerWorker = new BrokerSharedWorker()
    const computeWorker = new ComputeSharedWorker()

    brokerPort = brokerWorker.port
    const computePort = computeWorker.port

    // 3. Pass the compute port to the broker worker
    brokerPort.postMessage({ type: "INIT_COMPUTE_PORT", port: computePort }, [
        computePort,
    ])

    // 4. Set up the listener for messages coming FROM the broker TO the UI
    brokerPort.onmessage = (event: MessageEvent<BrokerToUiMessage>) => {
        const message = event.data
        if (message.type === "STATUS") {
            logger.debug(
                { status: message.status },
                "Hook received status update from broker."
            )
            broadcastStatus(message.status)
        } else if (message.type === "RESPONSE") {
            const { response } = message
            logger.trace(
                { responseId: response.id, action: "BROKER_TO_HOOK" },
                "Hook received response from broker."
            )
            const pending = pendingRequests.get(response.id)
            if (pending) {
                if (response.status === "SUCCESS") {
                    pending.resolve(response.results)
                } else {
                    pending.reject(response.results)
                }
                pendingRequests.delete(response.id)
            }
        }
    }
    brokerPort.start()
    logger.info("useComputeBroker: Worker orchestration complete.")
}

export function useComputeBroker() {
    const [status, setStatus] = useState<WorkerStatus>(lastKnownStatus)

    useEffect(() => {
        statusListeners.add(setStatus)
        setStatus(lastKnownStatus)

        // Initialize on the first component mount
        if (!isInitialized) {
            initializeWorkers()
        }

        return () => {
            statusListeners.delete(setStatus)
        }
    }, [])

    const execute = (code: string): Promise<ResultAtom[]> => {
        return new Promise((resolve, reject) => {
            if (!brokerPort) {
                const err = new Error(
                    "Broker port is not initialized. It may still be loading."
                )
                logger.error({ err }, "Execute called before broker was ready.")
                return reject(err)
            }

            const id = crypto.randomUUID()
            pendingRequests.set(id, { resolve, reject })

            const request: ComputeRequest = {
                id,
                type: "EXECUTE_PYTHON",
                payload: { code },
            }
            const message: UiToBrokerMessage = { type: "EXECUTE", request }

            logger.trace(
                { requestId: id, action: "HOOK_TO_BROKER" },
                "Hook sending execution request to broker."
            )
            brokerPort.postMessage(message)
        })
    }

    return { status, execute }
}
