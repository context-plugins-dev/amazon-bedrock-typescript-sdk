import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailAssessmentSchema, type GuardrailAssessment } from "./guardrail-assessment.js";

export type GuardrailTraceAssessment = {
  /** The output from the model. */
  modelOutput?: string[];
  /** The input assessment. */
  inputAssessment?: Record<string, GuardrailAssessment>;
  /** the output assessments. */
  outputAssessments?: Record<string, unknown>;
  /** Provides the reason for the action taken when harmful content is detected. */
  actionReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailTraceAssessmentSchema: Schema<GuardrailTraceAssessment> =
  s.object<GuardrailTraceAssessment>(
    {
      modelOutput: s.optional(s.array(s.string())),
      inputAssessment: s.optional(
        s.record(
          s.string(),
          s.lazy(() => guardrailAssessmentSchema),
        ),
      ),
      outputAssessments: s.optional(s.record(s.string(), s.unknown())),
      actionReason: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
