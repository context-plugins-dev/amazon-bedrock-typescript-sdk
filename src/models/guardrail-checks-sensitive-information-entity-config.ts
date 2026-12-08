import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeGuardrailChecksSensitiveInformationEntityConfigSchema,
  type TypeGuardrailChecksSensitiveInformationEntityConfig,
} from "./type-guardrail-checks-sensitive-information-entity-config.js";

export type GuardrailChecksSensitiveInformationEntityConfig = {
  /** The PII entity type to detect. */
  type: TypeGuardrailChecksSensitiveInformationEntityConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksSensitiveInformationEntityConfigSchema: Schema<GuardrailChecksSensitiveInformationEntityConfig> =
  s.object<GuardrailChecksSensitiveInformationEntityConfig>(
    {
      type: typeGuardrailChecksSensitiveInformationEntityConfigSchema,
    },
    { additionalProperties: s.json() },
  );
