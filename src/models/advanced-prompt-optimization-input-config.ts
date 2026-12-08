import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdvancedPromptOptimizationInputConfig = {
  /** The S3 URI of the JSONL input file containing prompt templates and evaluation samples. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedPromptOptimizationInputConfigSchema: Schema<AdvancedPromptOptimizationInputConfig> =
  s.object<AdvancedPromptOptimizationInputConfig>(
    {
      s3Uri: s.string(),
    },
    { additionalProperties: s.json() },
  );
