import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksContentFilterConfigSchema,
  type GuardrailChecksContentFilterConfig,
} from "./guardrail-checks-content-filter-config.js";
import {
  guardrailChecksPromptAttackConfigSchema,
  type GuardrailChecksPromptAttackConfig,
} from "./guardrail-checks-prompt-attack-config.js";
import {
  guardrailChecksSensitiveInformationConfigSchema,
  type GuardrailChecksSensitiveInformationConfig,
} from "./guardrail-checks-sensitive-information-config.js";

export type GuardrailChecksConfig = {
  contentFilter?: GuardrailChecksContentFilterConfig;
  promptAttack?: GuardrailChecksPromptAttackConfig;
  sensitiveInformation?: GuardrailChecksSensitiveInformationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksConfigSchema: Schema<GuardrailChecksConfig> = s.object<GuardrailChecksConfig>(
  {
    contentFilter: s.optional(s.lazy(() => guardrailChecksContentFilterConfigSchema)),
    promptAttack: s.optional(s.lazy(() => guardrailChecksPromptAttackConfigSchema)),
    sensitiveInformation: s.optional(s.lazy(() => guardrailChecksSensitiveInformationConfigSchema)),
  },
  { additionalProperties: s.json() },
);
