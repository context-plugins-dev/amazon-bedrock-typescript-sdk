import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  guardrailChecksSensitiveInformationEntityConfigSchema,
  type GuardrailChecksSensitiveInformationEntityConfig,
} from "./guardrail-checks-sensitive-information-entity-config.js";

export type GuardrailChecksSensitiveInformationConfig = {
  /** The sensitive information entity types to detect. */
  entities: GuardrailChecksSensitiveInformationEntityConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const guardrailChecksSensitiveInformationConfigSchema: Schema<GuardrailChecksSensitiveInformationConfig> =
  s.object<GuardrailChecksSensitiveInformationConfig>(
    {
      entities: s.array(s.lazy(() => guardrailChecksSensitiveInformationEntityConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
