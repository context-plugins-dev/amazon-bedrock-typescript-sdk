import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the flow. When you submit this request, the status will be NotPrepared. If updating
 * fails, the status becomes Failed.
 */
export const StatusUpdateFlowResponse = {
  Failed: "Failed",
  Prepared: "Prepared",
  Preparing: "Preparing",
  NotPrepared: "NotPrepared",
} as const;
export type StatusUpdateFlowResponse =
  | (typeof StatusUpdateFlowResponse)[keyof typeof StatusUpdateFlowResponse]
  | (string & {});

export const statusUpdateFlowResponseSchema: EnumSchema<StatusUpdateFlowResponse> =
  s.enumOf<StatusUpdateFlowResponse>(StatusUpdateFlowResponse);
