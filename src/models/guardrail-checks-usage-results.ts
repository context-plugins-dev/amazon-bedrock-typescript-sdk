import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksContentFilterUsageSchema,
  type GuardrailChecksContentFilterUsage,
} from "./guardrail-checks-content-filter-usage.js";
import {
  guardrailChecksPromptAttackUsageSchema,
  type GuardrailChecksPromptAttackUsage,
} from "./guardrail-checks-prompt-attack-usage.js";
import {
  guardrailChecksSensitiveInformationUsageSchema,
  type GuardrailChecksSensitiveInformationUsage,
} from "./guardrail-checks-sensitive-information-usage.js";

export type GuardrailChecksUsageResults = {
  contentFilter?: GuardrailChecksContentFilterUsage;
  promptAttack?: GuardrailChecksPromptAttackUsage;
  sensitiveInformation?: GuardrailChecksSensitiveInformationUsage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksUsageResultsSchema: Schema<GuardrailChecksUsageResults> =
  s.object<GuardrailChecksUsageResults>(
    {
      contentFilter: s.optional(s.lazy(() => guardrailChecksContentFilterUsageSchema)),
      promptAttack: s.optional(s.lazy(() => guardrailChecksPromptAttackUsageSchema)),
      sensitiveInformation: s.optional(s.lazy(() => guardrailChecksSensitiveInformationUsageSchema)),
    },
    { additionalProperties: s.json() },
  );
