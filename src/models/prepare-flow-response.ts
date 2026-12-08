import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusPrepareFlowResponseSchema,
  type StatusPrepareFlowResponse,
} from "./status-prepare-flow-response.js";

export type PrepareFlowResponse = {
  /** The unique identifier of the flow. */
  id: string;
  /**
   * The status of the flow. When you submit this request, the status will be NotPrepared. If
   * preparation succeeds, the status becomes Prepared. If it fails, the status becomes FAILED.
   */
  status: StatusPrepareFlowResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const prepareFlowResponseSchema: Schema<PrepareFlowResponse> = s.object<PrepareFlowResponse>(
  {
    id: s.string(),
    status: statusPrepareFlowResponseSchema,
  },
  { additionalProperties: s.json() },
);
