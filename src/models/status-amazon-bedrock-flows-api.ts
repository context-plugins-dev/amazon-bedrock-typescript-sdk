import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the flow. When you submit this request, the status will be NotPrepared. If creation
 * fails, the status becomes Failed.
 */
export const StatusAmazonBedrockFlowsApi = {
  Failed: "Failed",
  Prepared: "Prepared",
  Preparing: "Preparing",
  NotPrepared: "NotPrepared",
} as const;
export type StatusAmazonBedrockFlowsApi =
  | (typeof StatusAmazonBedrockFlowsApi)[keyof typeof StatusAmazonBedrockFlowsApi]
  | (string & {});

export const statusAmazonBedrockFlowsApiSchema: EnumSchema<StatusAmazonBedrockFlowsApi> =
  s.enumOf<StatusAmazonBedrockFlowsApi>(StatusAmazonBedrockFlowsApi);
