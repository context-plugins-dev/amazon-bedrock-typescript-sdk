import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdvancedPromptOptimizationJobBatchDeleteRequest = {
  /** A list of advanced prompt optimization job identifiers (ARNs or IDs) to delete. */
  jobIdentifiers: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedPromptOptimizationJobBatchDeleteRequestSchema: Schema<AdvancedPromptOptimizationJobBatchDeleteRequest> =
  s.object<AdvancedPromptOptimizationJobBatchDeleteRequest>(
    {
      jobIdentifiers: s.array(s.string()),
    },
    { additionalProperties: s.json() },
  );
