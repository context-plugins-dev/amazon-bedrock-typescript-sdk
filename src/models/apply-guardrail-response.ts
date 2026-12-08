import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionApplyGuardrailResponseSchema,
  type ActionApplyGuardrailResponse,
} from "./action-apply-guardrail-response.js";
import { guardrailAssessmentSchema, type GuardrailAssessment } from "./guardrail-assessment.js";
import { guardrailCoverageSchema, type GuardrailCoverage } from "./guardrail-coverage.js";
import { guardrailOutputContentSchema, type GuardrailOutputContent } from "./guardrail-output-content.js";
import { guardrailUsageSchema, type GuardrailUsage } from "./guardrail-usage.js";

export type ApplyGuardrailResponse = {
  usage: GuardrailUsage;
  /** The action taken in the response from the guardrail. */
  action: ActionApplyGuardrailResponse;
  /** The reason for the action taken when harmful content is detected. */
  actionReason?: string;
  /** The output details in the response from the guardrail. */
  outputs: GuardrailOutputContent[];
  /** The assessment details in the response from the guardrail. */
  assessments: GuardrailAssessment[];
  guardrailCoverage?: GuardrailCoverage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applyGuardrailResponseSchema: Schema<ApplyGuardrailResponse> = s.object<ApplyGuardrailResponse>(
  {
    usage: guardrailUsageSchema,
    action: actionApplyGuardrailResponseSchema,
    actionReason: s.optional(s.string()),
    outputs: s.array(s.lazy(() => guardrailOutputContentSchema)),
    assessments: s.array(s.lazy(() => guardrailAssessmentSchema)),
    guardrailCoverage: s.optional(s.lazy(() => guardrailCoverageSchema)),
  },
  { additionalProperties: s.json() },
);
