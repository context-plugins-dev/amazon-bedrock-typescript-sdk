import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountEnforcedGuardrailOutputConfigurationSchema,
  type AccountEnforcedGuardrailOutputConfiguration,
} from "./account-enforced-guardrail-output-configuration.js";

export type ListEnforcedGuardrailsConfigurationResponse = {
  /** Array of AccountEnforcedGuardrailOutputConfiguration objects. */
  guardrailsConfig: AccountEnforcedGuardrailOutputConfiguration[];
  /** Opaque continuation token of previous paginated response. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEnforcedGuardrailsConfigurationResponseSchema: Schema<ListEnforcedGuardrailsConfigurationResponse> =
  s.object<ListEnforcedGuardrailsConfigurationResponse>(
    {
      guardrailsConfig: s.array(s.lazy(() => accountEnforcedGuardrailOutputConfigurationSchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
