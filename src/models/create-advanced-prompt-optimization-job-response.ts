import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateAdvancedPromptOptimizationJobResponse = {
  /** The Amazon Resource Name (ARN) of the created advanced prompt optimization job. */
  jobArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createAdvancedPromptOptimizationJobResponseSchema: Schema<CreateAdvancedPromptOptimizationJobResponse> =
  s.object<CreateAdvancedPromptOptimizationJobResponse>(
    {
      jobArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
