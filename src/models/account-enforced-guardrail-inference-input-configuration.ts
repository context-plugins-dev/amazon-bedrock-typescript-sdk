import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelEnforcementSchema, type ModelEnforcement } from "./model-enforcement.js";
import {
  selectiveContentGuardingSchema,
  type SelectiveContentGuarding,
} from "./selective-content-guarding.js";

export type AccountEnforcedGuardrailInferenceInputConfiguration = {
  /** Identifier for the guardrail, could be the ID or the ARN. */
  guardrailIdentifier: string;
  /** Numerical guardrail version. */
  guardrailVersion: string;
  selectiveContentGuarding?: SelectiveContentGuarding;
  modelEnforcement?: ModelEnforcement;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountEnforcedGuardrailInferenceInputConfigurationSchema: Schema<AccountEnforcedGuardrailInferenceInputConfiguration> =
  s.object<AccountEnforcedGuardrailInferenceInputConfiguration>(
    {
      guardrailIdentifier: s.string(),
      guardrailVersion: s.string(),
      selectiveContentGuarding: s.optional(s.lazy(() => selectiveContentGuardingSchema)),
      modelEnforcement: s.optional(s.lazy(() => modelEnforcementSchema)),
    },
    { additionalProperties: s.json() },
  );
