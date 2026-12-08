import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The execution status indicating whether the online evaluation is currently running. */
export const ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
} as const;
export type ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi =
  | (typeof ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi)[keyof typeof ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi]
  | (string & {});

export const executionStatusAmazonBedrockOnlineEvaluationConfigsApiSchema: EnumSchema<ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi> =
  s.enumOf<ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi>(
    ExecutionStatusAmazonBedrockOnlineEvaluationConfigsApi,
  );
