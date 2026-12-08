import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModelEnforcement = {
  /** Models to enforce the guardrail on. */
  includedModels: string[];
  /** Models to exclude from enforcement of the guardrail. */
  excludedModels: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelEnforcementSchema: Schema<ModelEnforcement> = s.object<ModelEnforcement>(
  {
    includedModels: s.array(s.string()),
    excludedModels: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
