/// <reference lib="webworker" />

import type {
    UiToBrokerMessage,
    BrokerToUiMessage,
    ComputeRequest,
    ComputeResponse,
    WorkerStatus,
} from "../types/compute"
import pino from "pino"

const logger = pino({ level: "trace" })

// --- Shared State ---
const requestQueue: ComputeRequest[] = []
let isComputerBusy = true
const uiPorts = new Set<MessagePort>()
let computePort: MessagePort | null = null
let lastKnownStatus: WorkerStatus = {
    state: "INITIALIZING",
    message: "Broker waiting for compute connection...",
}

function broadcastToUIs(message: BrokerToUiMessage) {
    logger.trace(
        { messageType: message.type, listenerCount: uiPorts.size },
        "Broker broadcasting to all UI ports."
    )
    for (const port of uiPorts) {
        port.postMessage(message)
    }
}

function processQueue() {
    if (!computePort || isComputerBusy || requestQueue.length === 0) {
        return
    }
    isComputerBusy = true
    const nextRequest = requestQueue.shift()
    if (nextRequest) {
        logger.trace(
            { requestId: nextRequest.id, action: "BROKER_TO_COMPUTER" },
            "Broker sending request to compute worker."
        )
        computePort.postMessage(nextRequest)
    }
}

const swScope = self as unknown as SharedWorkerGlobalScope

swScope.onconnect = (event: MessageEvent) => {
    const port = event.ports[0]
    uiPorts.add(port)
    logger.info({ portCount: uiPorts.size }, "New UI port connected to broker.")

    // Immediately send the last known status to the new client
    port.postMessage({ type: "STATUS", status: lastKnownStatus })

    port.onmessage = (
        e: MessageEvent<
            UiToBrokerMessage | { type: "INIT_COMPUTE_PORT"; port: MessagePort }
        >
    ) => {
        const message = e.data

        if (message.type === "INIT_COMPUTE_PORT") {
            computePort = message.port
            logger.info("Broker received and initialized compute port.")

            // Listen for messages from the Compute Worker
            computePort.onmessage = (event: MessageEvent<any>) => {
                const computeMessage = event.data
                logger.trace(
                    { messageType: computeMessage.type, action: "COMPUTER_TO_BROKER" },
                    "Broker received message from compute worker."
                )

                if (computeMessage.type === "STATUS") {
                    const status = computeMessage.status as WorkerStatus
                    isComputerBusy = status.state !== "READY"
                    lastKnownStatus = status
                    broadcastToUIs({ type: "STATUS", status })
                    if (!isComputerBusy) {
                        processQueue()
                    }
                } else {
                    const response = computeMessage as ComputeResponse
                    broadcastToUIs({ type: "RESPONSE", response })
                    isComputerBusy = false
                    processQueue()
                }
            }
            computePort.start()
            // Now that the compute port is initialized, send the last known status
            port.postMessage({ type: "STATUS", status: lastKnownStatus })
            return
        }

        logger.trace(
            { messageType: message.type, action: "HOOK_TO_BROKER" },
            "Broker received message from a UI port."
        )
        if (message.type === "EXECUTE") {
            requestQueue.push(message.request)
            logger.debug(
                { requestId: message.request.id, queueSize: requestQueue.length },
                "Request added to queue."
            )
            processQueue()
        }
    }

    port.start()
}

logger.info("Broker SharedWorker initialized.")
