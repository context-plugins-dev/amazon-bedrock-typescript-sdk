import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { guardrailOriginSchema, type GuardrailOrigin } from "./guardrail-origin.js";
import { guardrailOwnershipSchema, type GuardrailOwnership } from "./guardrail-ownership.js";

export type AppliedGuardrailDetails = {
  /** The unique ID of the guardrail that was applied. */
  guardrailId?: string;
  /** The version of the guardrail that was applied. */
  guardrailVersion?: string;
  /** The ARN of the guardrail that was applied. */
  guardrailArn?: string;
  /**
   * The origin of how the guardrail was applied. This can be either requested at the API level or
   * enforced at the account or organization level as a default guardrail.
   */
  guardrailOrigin?: GuardrailOrigin[];
  /**
   * The ownership type of the guardrail, indicating whether it is owned by the requesting account
   * or is a cross-account guardrail shared from another AWS account.
   */
  guardrailOwnership?: GuardrailOwnership;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const appliedGuardrailDetailsSchema: Schema<AppliedGuardrailDetails> =
  s.object<AppliedGuardrailDetails>(
    {
      guardrailId: s.optional(s.string()),
      guardrailVersion: s.optional(s.string()),
      guardrailArn: s.optional(s.string()),
      guardrailOrigin: s.optional(s.array(s.lazy(() => guardrailOriginSchema))),
      guardrailOwnership: s.optional(s.lazy(() => guardrailOwnershipSchema)),
    },
    { additionalProperties: s.json() },
  );
