import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailTraceAssessmentSchema,
  type GuardrailTraceAssessment,
} from "./guardrail-trace-assessment.js";
import { promptRouterTraceSchema, type PromptRouterTrace } from "./prompt-router-trace.js";

export type ConverseStreamTrace = {
  guardrail?: GuardrailTraceAssessment;
  promptRouter?: PromptRouterTrace;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const converseStreamTraceSchema: Schema<ConverseStreamTrace> = s.object<ConverseStreamTrace>(
  {
    guardrail: s.optional(s.lazy(() => guardrailTraceAssessmentSchema)),
    promptRouter: s.optional(s.lazy(() => promptRouterTraceSchema)),
  },
  { additionalProperties: s.json() },
);
