// src/types/compute.ts

/**
 * A unique identifier for a compute request.
 */
export type RequestId = string

/**
 * A request to perform a computation, sent from the UI to the Broker.
 */
export interface ComputeRequest {
    id: RequestId
    type: "EXECUTE_PYTHON" | "LOAD_PACKAGES"
    payload: {
        code?: string
        packages?: string[]
    }
}

/**
 * A single piece of output from a computation.
 * This structure is inspired by Jupyter notebooks and is the
 * "abstract compute atom" for our system.
 */
export type ResultAtom =
    | { type: "text/plain"; data: string }
    | { type: "text/latex"; data: string }
    | { type: "error/traceback"; data: string }
    | { type: "application/json"; data: string }

/**
 * The complete result of a computation, sent from the Broker to the UI.
 */
export interface ComputeResponse {
    id: RequestId // Corresponds to the request ID
    status: "SUCCESS" | "ERROR"
    results: ResultAtom[]
}

/**
 * The status of the compute worker, used for UI feedback.
 */
export interface WorkerStatus {
    state: "INITIALIZING" | "DOWNLOADING" | "LOADING" | "READY" | "BUSY" | "ERROR"
    message: string
}

/**
 * Defines the structure of messages sent from the UI thread to the Broker Worker.
 */
export type UiToBrokerMessage =
    | {
          type: "EXECUTE"
          request: ComputeRequest
      }
    | {
          type: "MARK_COMPLETE"
      }

/**
 * Defines the structure of messages sent from the Broker Worker to the UI thread.
 */
export type BrokerToUiMessage =
    | {
          type: "STATUS"
          status: WorkerStatus
      }
    | {
          type: "RESPONSE"
          response: ComputeResponse
      }
