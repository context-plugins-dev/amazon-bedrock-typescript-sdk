import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvokeBlueprintOptimizationAsyncResponse = {
  /** ARN of the blueprint optimization job */
  invocationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invokeBlueprintOptimizationAsyncResponseSchema: Schema<InvokeBlueprintOptimizationAsyncResponse> =
  s.object<InvokeBlueprintOptimizationAsyncResponse>(
    {
      invocationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
