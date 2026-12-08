import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PutEnforcedGuardrailConfigurationResponse = {
  /** Unique ID for the account enforced configuration. */
  configId?: string;
  /** Timestamp. */
  updatedAt?: Date;
  /** The ARN of the role used to update the configuration. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const putEnforcedGuardrailConfigurationResponseSchema: Schema<PutEnforcedGuardrailConfigurationResponse> =
  s.object<PutEnforcedGuardrailConfigurationResponse>(
    {
      configId: s.optional(s.string()),
      updatedAt: s.optional(s.dateTime()),
      updatedBy: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
