import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailPiiEntitySchema, type GuardrailPiiEntity } from "./guardrail-pii-entity.js";
import { guardrailRegexSchema, type GuardrailRegex } from "./guardrail-regex.js";

export type GuardrailSensitiveInformationPolicy = {
  /** The list of PII entities configured for the guardrail. */
  piiEntities?: GuardrailPiiEntity[];
  /** The list of regular expressions configured for the guardrail. */
  regexes?: GuardrailRegex[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailSensitiveInformationPolicySchema: Schema<GuardrailSensitiveInformationPolicy> =
  s.object<GuardrailSensitiveInformationPolicy>(
    {
      piiEntities: s.optional(s.array(s.lazy(() => guardrailPiiEntitySchema))),
      regexes: s.optional(s.array(s.lazy(() => guardrailRegexSchema))),
    },
    { additionalProperties: s.json() },
  );
