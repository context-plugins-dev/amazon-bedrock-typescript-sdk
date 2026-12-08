import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountEnforcedGuardrailInferenceInputConfigurationSchema,
  type AccountEnforcedGuardrailInferenceInputConfiguration,
} from "./account-enforced-guardrail-inference-input-configuration.js";

export type EnforcedGuardrailsConfigurationRequest = {
  /** Unique ID for the account enforced configuration. */
  configId?: string;
  guardrailInferenceConfig: AccountEnforcedGuardrailInferenceInputConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enforcedGuardrailsConfigurationRequestSchema: Schema<EnforcedGuardrailsConfigurationRequest> =
  s.object<EnforcedGuardrailsConfigurationRequest>(
    {
      configId: s.optional(s.string()),
      guardrailInferenceConfig: accountEnforcedGuardrailInferenceInputConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
