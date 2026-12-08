import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the online evaluation configuration. */
export const StatusAmazonBedrockOnlineEvaluationConfigsApi = {
  Active: "ACTIVE",
  Creating: "CREATING",
  CreateFailed: "CREATE_FAILED",
  Updating: "UPDATING",
  UpdateFailed: "UPDATE_FAILED",
  Deleting: "DELETING",
  Error: "ERROR",
} as const;
export type StatusAmazonBedrockOnlineEvaluationConfigsApi =
  | (typeof StatusAmazonBedrockOnlineEvaluationConfigsApi)[keyof typeof StatusAmazonBedrockOnlineEvaluationConfigsApi]
  | (string & {});

export const statusAmazonBedrockOnlineEvaluationConfigsApiSchema: EnumSchema<StatusAmazonBedrockOnlineEvaluationConfigsApi> =
  s.enumOf<StatusAmazonBedrockOnlineEvaluationConfigsApi>(StatusAmazonBedrockOnlineEvaluationConfigsApi);
