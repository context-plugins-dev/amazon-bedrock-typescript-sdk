import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchEvaluationTraceConfig = {
  /** The ARN of the completed batch evaluation to use as the trace source. */
  batchEvaluationArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchEvaluationTraceConfigSchema: Schema<BatchEvaluationTraceConfig> =
  s.object<BatchEvaluationTraceConfig>(
    {
      batchEvaluationArn: s.string(),
    },
    { additionalProperties: s.json() },
  );
