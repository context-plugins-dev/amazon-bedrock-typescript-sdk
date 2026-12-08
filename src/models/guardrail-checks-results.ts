import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksContentFilterResultSchema,
  type GuardrailChecksContentFilterResult,
} from "./guardrail-checks-content-filter-result.js";
import {
  guardrailChecksPromptAttackResultSchema,
  type GuardrailChecksPromptAttackResult,
} from "./guardrail-checks-prompt-attack-result.js";
import {
  guardrailChecksSensitiveInformationResultSchema,
  type GuardrailChecksSensitiveInformationResult,
} from "./guardrail-checks-sensitive-information-result.js";

export type GuardrailChecksResults = {
  contentFilter?: GuardrailChecksContentFilterResult;
  promptAttack?: GuardrailChecksPromptAttackResult;
  sensitiveInformation?: GuardrailChecksSensitiveInformationResult;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksResultsSchema: Schema<GuardrailChecksResults> = s.object<GuardrailChecksResults>(
  {
    contentFilter: s.optional(s.lazy(() => guardrailChecksContentFilterResultSchema)),
    promptAttack: s.optional(s.lazy(() => guardrailChecksPromptAttackResultSchema)),
    sensitiveInformation: s.optional(s.lazy(() => guardrailChecksSensitiveInformationResultSchema)),
  },
  { additionalProperties: s.json() },
);
