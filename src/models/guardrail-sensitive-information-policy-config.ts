import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailPiiEntityConfigSchema,
  type GuardrailPiiEntityConfig,
} from "./guardrail-pii-entity-config.js";
import { guardrailRegexConfigSchema, type GuardrailRegexConfig } from "./guardrail-regex-config.js";

export type GuardrailSensitiveInformationPolicyConfig = {
  /** A list of PII entities to configure to the guardrail. */
  piiEntitiesConfig?: GuardrailPiiEntityConfig[];
  /** A list of regular expressions to configure to the guardrail. */
  regexesConfig?: GuardrailRegexConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailSensitiveInformationPolicyConfigSchema: Schema<GuardrailSensitiveInformationPolicyConfig> =
  s.object<GuardrailSensitiveInformationPolicyConfig>(
    {
      piiEntitiesConfig: s.optional(s.array(s.lazy(() => guardrailPiiEntityConfigSchema))),
      regexesConfig: s.optional(s.array(s.lazy(() => guardrailRegexConfigSchema))),
    },
    { additionalProperties: s.json() },
  );
