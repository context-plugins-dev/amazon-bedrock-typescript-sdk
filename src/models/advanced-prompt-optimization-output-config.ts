import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AdvancedPromptOptimizationOutputConfig = {
  /** The S3 URI prefix where the optimization results will be written. */
  s3Uri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const advancedPromptOptimizationOutputConfigSchema: Schema<AdvancedPromptOptimizationOutputConfig> =
  s.object<AdvancedPromptOptimizationOutputConfig>(
    {
      s3Uri: s.string(),
    },
    { additionalProperties: s.json() },
  );
