import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailPiiEntityFilterSchema,
  type GuardrailPiiEntityFilter,
} from "./guardrail-pii-entity-filter.js";
import { guardrailRegexFilterSchema, type GuardrailRegexFilter } from "./guardrail-regex-filter.js";

export type GuardrailSensitiveInformationPolicyAssessment = {
  /** The PII entities in the assessment. */
  piiEntities: GuardrailPiiEntityFilter[];
  /** The regex queries in the assessment. */
  regexes: GuardrailRegexFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailSensitiveInformationPolicyAssessmentSchema: Schema<GuardrailSensitiveInformationPolicyAssessment> =
  s.object<GuardrailSensitiveInformationPolicyAssessment>(
    {
      piiEntities: s.array(s.lazy(() => guardrailPiiEntityFilterSchema)),
      regexes: s.array(s.lazy(() => guardrailRegexFilterSchema)),
    },
    { additionalProperties: s.json() },
  );
