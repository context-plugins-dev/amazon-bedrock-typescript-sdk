import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the flow. When you submit this request, the status will be NotPrepared. If
 * preparation succeeds, the status becomes Prepared. If it fails, the status becomes FAILED.
 */
export const StatusPrepareFlowResponse = {
  Failed: "Failed",
  Prepared: "Prepared",
  Preparing: "Preparing",
  NotPrepared: "NotPrepared",
} as const;
export type StatusPrepareFlowResponse =
  | (typeof StatusPrepareFlowResponse)[keyof typeof StatusPrepareFlowResponse]
  | (string & {});

export const statusPrepareFlowResponseSchema: EnumSchema<StatusPrepareFlowResponse> =
  s.enumOf<StatusPrepareFlowResponse>(StatusPrepareFlowResponse);
